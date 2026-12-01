// What the features of the page share with each other. While some of them are still plain scripts (src/lib/legacy)
// the values live on window.*; components go through here, so only this file changes when the last script is gone.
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

  /** The Updates feature publishes how to read the switch and how to install; others call them. */
  provide({ install }) {
    window.agUpdNow = readInstallNow;
    window.agUpdInstall = install;
  }

  shouldInstallNow() {
    return !!window.agUpdNow?.();
  }

  install() {
    return window.agUpdInstall?.();
  }

  /** an app with its own "Update all" (this one) installs everything itself, itself last */
  get hasOwnUpdateAll() {
    return !!window.agOwnUpdateAll;
  }
  set hasOwnUpdateAll(value) {
    window.agOwnUpdateAll = value;
  }
}
export const updates = new Updates();

/** is the start setup showing the Settings cards on its own screens? */
export const startSetup = {
  get isOpen() {
    return !!window.agSetupOpen;
  },
  set isOpen(value) {
    window.agSetupOpen = value;
  },
};

/** calls `listener` with the version shown in the name bar ("v1.2"), now and each time it changes */
export function watchAppVersion(listener) {
  let last = null;
  const read = () => {
    const version = document.querySelector("#agname .agv")?.textContent || "";
    if (version !== last) listener((last = version));
  };
  const observer = new MutationObserver(read);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  read();
  return () => observer.disconnect();
}
