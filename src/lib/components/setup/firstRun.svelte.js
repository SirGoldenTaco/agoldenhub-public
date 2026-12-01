// Once per device: the first time the app opens, and once after updating from a version that didn't have the start
// setup, it opens by itself (nothing here sets or resets a setting: the screens show the app's own controls).
import { tick, untrack } from "svelte";
import { hub } from "#lib/state/hub.svelte.js";
import { tabs } from "#lib/state/tabs.svelte.js";
import { isSetupDone, veil, walkthrough } from "./walkthrough.svelte.js";

/** the app's screen is never kept hidden longer than this, even when the setup can't open */
const LONGEST_VEIL = 4000;

/** Call while a component is being set up (SetupCard): the setup opens once the app rows have arrived, or once it is
 * known they won't (no app to answer: a plain browser). */
export function firstRun() {
  if (isSetupDone()) {
    veil(false);
    return;
  }
  let pending = true;

  $effect(() => {
    const timer = setTimeout(() => veil(false), LONGEST_VEIL);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (!pending || (!hub.drawn && hub.error === null)) return;
    pending = false;
    untrack(openOnSettings);
  });
}

/** the setup lends the Settings cards, which only show on their tab: it is opened for the setup, and the tab the app
 * was on comes back after */
async function openOnSettings() {
  if (isSetupDone() || walkthrough.isOpen) return;
  const cameFrom = tabs.current;
  const returnToTab = () => {
    if (cameFrom !== "set") tabs.show(cameFrom);
  };
  tabs.show("set");
  await tick();
  if (!walkthrough.start({ afterClose: returnToTab })) {
    returnToTab();
    veil(false);
  }
}
