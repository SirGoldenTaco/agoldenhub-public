// The main screen writes "aGoldenHub 1.2" (on a phone also "· pull down to check for updates") in #verbar. The name
// bar shows that version itself, so the line is hidden, or cut down to what else it says.
import { setText } from "./setText.js";

const VERSION_LINE = /^aGoldenHub\s+v?(\d+(?:\.\d+)+)\s*(?:·\s*)?(.*)$/;
const BARE_VERSION = /^v(?:ersion)?\s*\d+(?:\.\d+)+$/i;

/** @returns {string} the version the line was giving ("1.2"), or "" when it gives none */
export function takeVersion(line) {
  let version = "";
  const text = line.textContent.trim();
  const found =
    !line.children.length && text.length <= 160 && VERSION_LINE.exec(text);
  if (found) {
    const [, number, rest] = found;
    version = number.replace(/\.0$/, "");
    if (rest) {
      setText(line, rest.charAt(0).toUpperCase() + rest.slice(1));
      if (line.style.display === "none") line.style.display = "";
    } else {
      line.style.display = "none";
      line.setAttribute("data-agver", "1");
    }
  }
  // a hidden line that says something else now is shown again
  if (line.hasAttribute("data-agver")) {
    const now = line.textContent.trim();
    if (now && !VERSION_LINE.test(now) && !BARE_VERSION.test(now)) {
      line.style.display = "";
      line.removeAttribute("data-agver");
    }
  }
  return version;
}
