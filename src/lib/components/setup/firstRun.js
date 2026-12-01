// Once per device: the first time the app opens, and once after updating from a version that didn't have the start
// setup, it opens by itself (nothing here sets or resets a setting: the screens show the app's own controls).
import { settingsAreDrawn } from "./settingsSteps.js";
import { isSetupDone, veil } from "./walkthrough.svelte.js";

const FIRST_TRY = 400;
const RETRY = 250;
const TRIES = 6;
const TAB_OPENING = 700;
const LONGEST_VEIL = 4000;
const STOP_WAITING = 10 * 60 * 1000;

const tabButton = (tab) =>
  document.querySelector(`#tabs > button[data-tab="${tab}"]`);

/**
 * @param {typeof import("./walkthrough.svelte.js").walkthrough} walkthrough
 * @returns {() => void} stops everything still pending
 */
export function startFirstRun(walkthrough) {
  if (isSetupDone()) {
    veil(false);
    return () => {};
  }
  const timers = new Set();
  const later = (action, delay) => timers.add(setTimeout(action, delay));
  /** the tab the app was on before Settings was opened for the setup */
  let cameFrom;
  let openedSettings = false;
  let tries = 0;
  let mayWait = true;
  let observer;
  let debounce = 0;

  function returnToTab() {
    if (cameFrom) tabButton(cameFrom)?.click();
    cameFrom = undefined;
  }

  /** unless this is the last chance, it is not started over settings that are still being drawn */
  const start = (lastChance) =>
    (lastChance || settingsAreDrawn()) &&
    walkthrough.start({ afterClose: returnToTab });

  function startOnSettingsTab(attemptNumber) {
    if (isSetupDone() || walkthrough.isOpen) return;
    const lastChance = attemptNumber === TRIES;
    if (start(lastChance)) return;
    if (!lastChance)
      return later(() => startOnSettingsTab(attemptNumber + 1), RETRY);
    returnToTab();
    veil(false);
  }

  /** @returns {boolean} whether there is nothing left to try */
  function autoStart(lastChance) {
    if (isSetupDone() || walkthrough.isOpen) return true;
    if (start(lastChance)) return true;
    // the settings only show on their tab: open it for the setup (the screen the app was on comes back after)
    if (openedSettings) return false;
    const settings = tabButton("set");
    if (!settings?.offsetParent) return false;
    openedSettings = true;
    const current = settings.parentElement.querySelector(":scope > .on");
    if (current === settings) return false;
    cameFrom = current?.dataset.tab;
    settings.click();
    later(() => startOnSettingsTab(1), TAB_OPENING);
    return true;
  }

  function stopWaiting() {
    mayWait = false;
    observer?.disconnect();
    clearTimeout(debounce);
  }

  // Settings that can't be shown yet: tried again whenever the page changes, for a while
  function waitForSettings() {
    if (!mayWait) return;
    observer = new MutationObserver(() => {
      if (debounce) return;
      debounce = setTimeout(() => {
        debounce = 0;
        if (isSetupDone() || autoStart(true)) stopWaiting();
      }, RETRY);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function attempt() {
    if (isSetupDone() || walkthrough.isOpen) return;
    tries += 1;
    if (autoStart(tries === TRIES)) return;
    if (tries < TRIES) later(attempt, RETRY);
    else {
      waitForSettings();
      veil(false);
    }
  }

  veil(true);
  later(() => veil(false), LONGEST_VEIL);
  later(attempt, FIRST_TRY);
  later(stopWaiting, STOP_WAITING);

  return () => {
    timers.forEach(clearTimeout);
    stopWaiting();
  };
}
