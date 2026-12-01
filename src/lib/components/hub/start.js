// Starting the main screen.
import { hub } from "#lib/state/hub.svelte.js";
import { checkScreen, toast } from "#lib/state/hub-overlays.svelte.js";
import { inView, load, pollRunning } from "./actions.js";

/** window.hubProgress: how far an install or uninstall is */
export function onProgress(key, pct, text) {
  hub.progress[key] = { pct, text };
  if (checkScreen.open) checkScreen.progress(pct);
}

/** Before the first render: the list from last time, shown right away (the real check replaces it a moment later). */
export function prepareHub() {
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
