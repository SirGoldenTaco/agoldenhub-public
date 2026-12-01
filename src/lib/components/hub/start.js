// Starting the main screen.
import { updates } from "#lib/state/app.svelte.js";
import { hub } from "#lib/state/hub.svelte.js";
import { checkScreen, toast } from "#lib/state/hub-overlays.svelte.js";
import { inView, load, pollRunning } from "./actions.js";
import { onCallDone } from "./bridge.js";
import { install, updateAll } from "./updating.js";

/** window.hubProgress: how far an install or uninstall is */
function onProgress(key, pct, text) {
  hub.progress[key] = { pct, text };
  if (checkScreen.open) checkScreen.progress(pct);
}

/** Before the first render: the names others call, and the list from last time (shown right away; the real check
replaces it a moment later). */
export function prepareHub() {
  // called by name from outside the page: the Android app (hubDone, hubProgress, hubRefresh) and the tray menu
  // (updateAll, install: desktop/main.js pageDo)
  window.hubDone = onCallDone;
  window.hubProgress = onProgress;
  window.hubRefresh = () => {
    load(false);
  };
  Object.assign(window, { updateAll, install });
  // The shared "install right away" of the name bar must not update aGoldenHub on its own while "Update all" is still
  // going (that restarted the Hub in the middle of the other apps): here Update all does it, aGoldenHub last.
  updates.hasOwnUpdateAll = true;
  try {
    const cached = JSON.parse(localStorage.getItem("hub.last") || "null");
    if (cached && cached.apps && !hub.apps.length) {
      hub.receive(cached);
      hub.redraw();
    }
  } catch (e) {}
}

/** Once the page is on screen. @returns {() => void} stops the regular check of which apps are open */
export function runHub() {
  load(false).then(() => {
    const info = hub.info;
    if (
      info.notify &&
      (!info.checkedAt || Date.now() - info.checkedAt > 600000)
    )
      return load(true);
  });
  // after "Update all" restarted aGoldenHub: what it did, once (also in Settings → Show the update log)
  try {
    const last = JSON.parse(localStorage.getItem("hub.lastAll") || "null");
    localStorage.removeItem("hub.lastAll");
    if (last && Date.now() - last.at < 20 * 60000)
      setTimeout(
        () =>
          toast(
            "Last Update all: " +
              last.text.replace(
                " aGoldenHub updates last and restarts now.",
                "",
              ) +
              " (Settings → Show the update log)",
            20000,
          ),
        1500,
      );
  } catch (e) {}
  const timer = setInterval(() => {
    if (inView()) pollRunning();
  }, 12000);
  return () => clearInterval(timer);
}
