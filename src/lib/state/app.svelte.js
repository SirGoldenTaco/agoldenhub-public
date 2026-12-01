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
