// The start setup while it is on screen: which step shows, and what opening and closing it does to the rest of the page.
import { flushSync, mount, unmount } from "svelte";
import { startSetup } from "#lib/state/app.svelte.js";
import SetupScreen from "./SetupScreen.svelte";
import { readSettingsSteps } from "./settingsSteps.js";

const DONE_KEY = "ag-setup-done";

/** has this device been through the start setup? (yes when that can't be known, so it never comes back forever) */
export function isSetupDone() {
  try {
    return localStorage.getItem(DONE_KEY) === "1";
  } catch {
    return true;
  }
}

function markSetupDone() {
  try {
    localStorage.setItem(DONE_KEY, "1");
  } catch {}
}

/** The first open keeps the app's screen hidden until the setup is up (class used by src/app.html). */
export function veil(on) {
  document.documentElement.classList.toggle("agsu-wait", on);
}

class Walkthrough {
  isOpen = $state(false);
  /** the groups of settings; around them, the welcome screen and the last one */
  steps = $state.raw([]);
  index = $state(0);
  count = $derived(this.steps.length + 2);
  isFirst = $derived(this.index === 0);
  isLast = $derived(this.index === this.count - 1);
  /** the settings group on screen; undefined on the welcome and last screens */
  step = $derived(this.steps[this.index - 1]);

  #screen;
  #appBack;
  #afterClose;

  /**
   * @param {{ afterClose?: () => void }} [options]
   * @returns {boolean} whether the setup is on screen: not when Settings has nothing to show yet
   */
  start({ afterClose } = {}) {
    if (this.isOpen) return true;
    const steps = readSettingsSteps();
    if (!steps.length) return false;

    this.steps = steps;
    this.index = 0;
    this.isOpen = true;
    this.#afterClose = afterClose;
    startSetup.isOpen = true;
    // on <body>: the settings it borrows are on a tab that can be hidden, and the first-open veil spares only this
    this.#screen = mount(SetupScreen, {
      target: document.body,
      props: { walkthrough: this },
    });
    flushSync();
    document.documentElement.style.overflow = "hidden";
    veil(false);

    // Android's Back key: the previous screen (on the first one, it leaves the setup as it is)
    this.#appBack = window.agBack;
    window.agBack = () => {
      if (this.isFirst) this.close();
      else this.back();
      return true;
    };
    return true;
  }

  next() {
    if (this.isLast) this.close();
    else this.index += 1;
  }

  back() {
    if (!this.isFirst) this.index -= 1;
  }

  close() {
    if (!this.isOpen) return;
    unmount(this.#screen); // puts the borrowed settings back, right away
    this.#screen = undefined;
    this.isOpen = false;
    document.documentElement.style.overflow = "";
    startSetup.isOpen = false;
    markSetupDone();
    window.agBack = this.#appBack;
    this.#afterClose?.();
  }
}

export const walkthrough = new Walkthrough();
