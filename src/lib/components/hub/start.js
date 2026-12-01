// Starting the main screen.
import { hub } from "#lib/state/hub.svelte.js";
import { tabs } from "#lib/state/tabs.svelte.js";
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
  // called by name from outside the page: the Android app (hubDone, hubProgress, hubRefresh, agBack) and the tray menu
  // (updateAll, install: desktop/main.js pageDo). The start setup puts its own agBack in while it is up.
  window.agBack = () => tabs.back();
  window.hubDone = onCallDone;
  window.hubProgress = onProgress;
  window.hubRefresh = () => {
    load(false);
  };
  Object.assign(window, { updateAll, install });
  try {
    const cached = JSON.parse(localStorage.getItem("hub.last") || "null");
    if (cached && cached.apps && !hub.apps.length) {
      hub.receive(cached);
    }
  } catch (e) {}
}

/** Once the page is on screen. @returns {() => void} stops what is still pending, and the regular checks */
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
  let lastAllNote;
  try {
    const last = JSON.parse(localStorage.getItem("hub.lastAll") || "null");
    localStorage.removeItem("hub.lastAll");
    if (last && Date.now() - last.at < 20 * 60000)
      lastAllNote = setTimeout(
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
    hub.now = Date.now(); // "Last checked … ago" moves on
    if (inView()) pollRunning();
  }, 12000);
  return () => {
    clearTimeout(lastAllNote);
    clearInterval(timer);
  };
}
