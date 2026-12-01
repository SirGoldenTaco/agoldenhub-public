// What can be worked out from the list of apps alone: statuses, order, and the words shown about versions.

// each app's own icon (small copies, so the list looks the same on Windows and Android), inlined into the page
const appIcons = import.meta.glob("#lib/assets/apps/*.png", {
  eager: true,
  import: "default",
});

/** the icon of the app with this key, or undefined (the card then shows the app's emoji) */
export function appIconUrl(key) {
  return appIcons[`/src/lib/assets/apps/${key}.png`];
}

/** how the apps list is shown: Cards (everything), Grid (cards side by side), List (one line each), Tiles (icons; click
one for its buttons) */
export const VIEWS = [
  { value: "cards", label: "Cards" },
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
  { value: "tiles", label: "Tiles" },
];

export function ago(time) {
  if (!time) return "never";
  const seconds = (Date.now() - time) / 1000;
  if (seconds < 90) return "just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + " min ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " h ago";
  return new Date(time).toLocaleDateString();
}

const versionNumbers = (version) =>
  String(version || "")
    .replace(/^v/, "")
    .split(".")
    .map((part) => parseInt(part, 10) || 0);

function compareVersions(a, b) {
  const x = versionNumbers(a),
    y = versionNumbers(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1;
  }
  return 0;
}

/** "v1.2.0" -> "1.2" */
export function tidyVersion(version) {
  const parts = String(version || "")
    .replace(/^v/, "")
    .split(".");
  while (parts.length > 2 && parts[parts.length - 1] === "0") parts.pop();
  return parts.join(".");
}

// the computer this runs on: Windows or Linux (both are the desktop app; `platform` says which)
export const isDesktop = (platform) =>
  platform === "windows" || platform === "linux";
const desktopName = (platform) =>
  platform === "linux" ? "Linux" : "Windows";

/** @returns {{ kind: "na"|"none"|"self"|"upd"|"ok"|"unk", label: string, pill: string }} */
export function appStatus(app, platform) {
  if (!app.here)
    return {
      kind: "na",
      label:
        platform === "linux" && app.onlyOn
          ? app.onlyOn
          : app.platforms === "android"
            ? "Android only"
            : "Windows only",
      pill: "",
    };
  if (!app.installed) return { kind: "none", label: "Not installed", pill: "" };
  if (app.selfUpdates) return { kind: "self", label: "Installed", pill: "ok" };
  if (app.latest && app.version && compareVersions(app.latest, app.version) > 0)
    return { kind: "upd", label: "Update available", pill: "upd" };
  if (app.latest && app.version)
    return { kind: "ok", label: "Up to date", pill: "ok" };
  return { kind: "unk", label: "Installed", pill: "ok" };
}

/** the tiles at the top: running apps first, then the most recently opened (from here or anywhere else: its window last
in front), then list order */
export function launcherOrder(apps) {
  return apps
    .filter((app) => app.here && app.installed && app.key !== "hub")
    .map((app, position) => ({
      app,
      position,
      running: !!app.running,
      last: app.last || 0,
    }))
    .sort(
      (x, y) =>
        y.running - x.running || y.last - x.last || x.position - y.position,
    )
    .map((entry) => entry.app);
}

const STATUS_RANK = { upd: 1, ok: 2, self: 2, unk: 2, none: 3, na: 4 };

/** the list: aGoldenHub first, then the apps running right now, then apps with an update, then installed ones, then not
installed, then other-device-only; inside each group the apps you use most first, then list order. `query` (already
trimmed and lower case) keeps the apps whose name or description holds every word of it. */
export function listOrder(apps, platform, query) {
  const rank = (app) =>
    app.key === "hub"
      ? 0
      : app.running && app.installed
        ? 0.5
        : STATUS_RANK[appStatus(app, platform).kind] || 5;
  return apps
    .map((app, position) => ({
      app,
      position,
      rank: rank(app),
      use: app.use || 0,
    }))
    .sort((x, y) => x.rank - y.rank || y.use - x.use || x.position - y.position)
    .map((entry) => entry.app)
    .filter(
      (app) =>
        !query ||
        query
          .split(/\s+/)
          .every((word) =>
            (app.name + " " + (app.desc || "")).toLowerCase().includes(word),
          ),
    );
}

const plain = (text) => ({ text, tag: "" });
const bold = (text) => ({ text, tag: "b" });
const bad = (text) => ({ text, tag: "bad" });

/** the versions line of an app's card, in pieces: plain words, bold versions, errors in red */
export function versionLine(app, platform) {
  if (!app.here)
    return [
      plain(
        "No " +
          (isDesktop(platform) ? desktopName(platform) : "Android") +
          " version yet",
      ),
      ...(app.latest
        ? [plain(" · newest is "), bold(tidyVersion(app.latest))]
        : []),
    ];
  if (app.installed)
    return [
      plain("Installed: "),
      bold(app.version ? tidyVersion(app.version) : "version unknown"),
      ...(app.selfUpdates
        ? [plain(" · updates itself when you open it")]
        : app.latest
          ? [plain(" · newest: "), bold(tidyVersion(app.latest))]
          : app.latestError
            ? [plain(" · "), bad(app.latestError)]
            : []),
    ];
  if (app.latest) return [plain("Newest: "), bold(tidyVersion(app.latest))];
  if (app.latestError) return [bad(app.latestError)];
  return app.selfUpdates ? [plain(app.installHint || "")] : [];
}

/** Windows: can this app be offered "Run as administrator" at all (installed, not this one, not a service)? */
export const adminApplies = (app, platform) =>
  platform === "windows" && app.installed && app.key !== "hub" && !app.service;
