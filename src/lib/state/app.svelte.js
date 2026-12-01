// What the features of the page share with each other.
const inBrowser = typeof window !== "undefined";

export const isFrench =
  inBrowser && /^fr/i.test(document.documentElement.lang || "");

const INSTALL_NOW_KEY = "ag-upd-now";
function readInstallNow() {
  try {
    return localStorage.getItem(INSTALL_NOW_KEY) === "1";
  } catch {
    return false;
  }
}

class Updates {
  /** Settings → Updates → "Install right away when I press Check for updates" */
  installNow = $state(inBrowser && readInstallNow());

  setInstallNow(on) {
    this.installNow = on;
    try {
      localStorage.setItem(INSTALL_NOW_KEY, on ? "1" : "0");
    } catch {}
  }
}
export const updates = new Updates();
