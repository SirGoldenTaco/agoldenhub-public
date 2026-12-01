// The theme (Dark, Light, AMOLED). The first-paint script in src/app.html puts the saved one on <html> (data-agtheme)
// before anything shows; from then on this keeps it, saves it and tells the phone's bars.
const STORAGE_KEY = "agolden-theme";
const THEMES = ["dark", "light", "amoled"];
const inBrowser = typeof document !== "undefined";

/** on Android the phone's status and navigation bars take the page's background, with dark or light icons to match */
function paintPhoneBars(name) {
  if (!window.agAndroid?.theme) return;
  setTimeout(() => {
    try {
      window.agAndroid.theme(
        name + "|" + getComputedStyle(document.body).backgroundColor,
      );
    } catch {}
  }, 0);
}

class Theme {
  /** the theme that is on screen: "dark", "light" or "amoled" */
  current = $state(
    (inBrowser && document.documentElement.getAttribute("data-agtheme")) ||
      "dark",
  );

  constructor() {
    if (inBrowser) paintPhoneBars(this.current);
  }

  /** @param {string} name */
  set(name) {
    if (!THEMES.includes(name)) return;
    try {
      localStorage.setItem(STORAGE_KEY, name);
    } catch {}
    this.current = name;
    document.documentElement.setAttribute("data-agtheme", name);
    paintPhoneBars(name);
  }
}

export const theme = new Theme();
