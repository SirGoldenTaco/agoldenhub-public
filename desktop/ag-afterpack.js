/* Build time only (electron-builder "afterPack"): writes resources\app-files.json, the exact list of the
 * files a Windows build ships with (relative path, size in bytes, SHA-256) and its folders. Danger zone → Uninstall in an
 * unzipped copy deletes exactly those (same name, same size, same SHA-256), never anything matched by a pattern.
 * Also: the portable .exe unpacks into a folder with its version in the name (12-26). With one name for every version, a
 * new .exe opened while the old version was still open couldn't replace the files in use and started the OLD version.
 * package.json: "build": { …, "afterPack": "./ag-afterpack.js" }. Not used by the app when it runs. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const LIST = "resources/app-files.json";
module.exports = async function (ctx) {
  if (ctx.electronPlatformName !== "win32") return;
  for (const t of ctx.targets || []) if (t.name === "portable" && t.options && typeof t.options.unpackDirName === "string") {
    const v = "-" + ctx.packager.appInfo.version; if (!t.options.unpackDirName.endsWith(v)) t.options.unpackDirName += v; console.log("  • unpacks to " + t.options.unpackDirName);
  }
  const root = ctx.appOutDir, files = [], dirs = [];
  (function walk(rel) {
    for (const n of fs.readdirSync(path.join(root, rel))) {
      const r = rel ? rel + "/" + n : n, st = fs.statSync(path.join(root, r));
      if (st.isDirectory()) { dirs.push(r); walk(r); } else if (r !== LIST) files.push([r, st.size, crypto.createHash("sha256").update(fs.readFileSync(path.join(root, r))).digest("hex")]);
    }
  })("");
  const exe = ctx.packager.appInfo.productFilename + ".exe";
  fs.writeFileSync(path.join(root, LIST), JSON.stringify({ exe, files, dirs }, null, 1));
  console.log("  • app-files.json: " + files.length + " files, " + dirs.length + " folders");
};
