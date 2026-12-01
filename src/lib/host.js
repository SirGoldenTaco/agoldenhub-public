// What the desktop app (desktop/main.js, tray.js) and the Android app (MainActivity.java) call by name, in one place.
// Nothing else in the page needs a window.* name.
import { load } from "#lib/components/hub/actions.js";
import { onCallDone } from "#lib/components/hub/bridge.js";
import { onProgress } from "#lib/components/hub/start.js";
import { install, updateAll } from "#lib/components/hub/updating.js";
import { tabs } from "#lib/state/tabs.svelte.js";
import { textSize } from "#lib/state/textsize.svelte.js";

const backHandlers = [];

/**
 * Something that wants the phone's Back key (and the shell's Back) while it is on screen. The newest is asked first;
 * the answer true means it dealt with it.
 * @param {() => boolean} handler
 * @returns {() => void} takes it away again
 */
export function onBack(handler) {
  backHandlers.push(handler);
  return () => {
    const index = backHandlers.lastIndexOf(handler);
    if (index >= 0) backHandlers.splice(index, 1);
  };
}

/** false: nothing is left to go back from (the phone then leaves the app) */
function goBack() {
  for (let index = backHandlers.length - 1; index >= 0; index--)
    if (backHandlers[index]()) return true;
  return false;
}

/** Before the first render. */
export function installHostApi() {
  // Android: results of what the app was asked to do, how far an install is, and "versions may have changed"
  window.hubDone = onCallDone;
  window.hubProgress = onProgress;
  window.hubRefresh = () => {
    load(false);
  };
  // the tray menu (desktop/main.js pageDo)
  Object.assign(window, { updateAll, install });
  // Android's Back key
  window.agBack = goBack;
  onBack(() => {
    if (tabs.current === "apps") return false;
    tabs.show("apps");
    return true;
  });
  // the desktop app takes Ctrl + / - / 0 before the page sees them and calls this instead (desktop/main.js)
  window.agTextSize = {
    bigger: () => textSize.bigger(),
    smaller: () => textSize.smaller(),
    reset: () => textSize.reset(),
    key: (key) => textSize.key(key),
  };
  textSize.apply();
  textSize.listen();
}
