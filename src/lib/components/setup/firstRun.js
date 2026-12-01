// Once per device: the first time the app opens, and once after updating from a version that didn't have the start
// setup, it opens by itself (nothing here sets or resets a setting: the screens show the app's own controls).
import { settingsSteps } from "./steps.js";
import { isSetupDone, veil } from "./walkthrough.svelte.js";

const FIRST_TRY = 400;
const RETRY = 250;
const TRIES = 6;
const LONGEST_VEIL = 4000;

/**
 * Waits a moment for every screen to have something to show (the app rows wait for the app's answer), then opens the
 * setup with whatever is there.
 * @param {typeof import("./walkthrough.svelte.js").walkthrough} walkthrough
 * @returns {() => void} stops everything still pending
 */
export function startFirstRun(walkthrough) {
  if (isSetupDone()) {
    veil(false);
    return () => {};
  }
  let tries = 0;
  let timer;

  function attempt() {
    if (isSetupDone() || walkthrough.isOpen) return;
    tries += 1;
    const everythingShows = settingsSteps.every(
      (step) => !step.ready || step.ready(),
    );
    if (everythingShows || tries === TRIES) {
      if (!walkthrough.start()) veil(false);
    } else timer = setTimeout(attempt, RETRY);
  }

  veil(true);
  const veilTimer = setTimeout(() => veil(false), LONGEST_VEIL);
  timer = setTimeout(attempt, FIRST_TRY);

  return () => {
    clearTimeout(timer);
    clearTimeout(veilTimer);
  };
}
