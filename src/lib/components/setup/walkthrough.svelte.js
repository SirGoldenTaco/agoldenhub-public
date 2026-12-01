// The start setup while it is on screen: which step shows, and what opening and closing it does to the rest of the page.
import { flushSync, mount, unmount } from "svelte";
import SetupScreen from "./SetupScreen.svelte";
import { onBack } from "#lib/host.js";
import { settingsSteps } from "./steps.js";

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
  #stopBack;
  #afterClose;

  /**
   * @param {{ afterClose?: () => void }} [options]
   * @returns {boolean} whether the setup is on screen
   */
  start({ afterClose } = {}) {
    if (this.isOpen) return true;
    this.steps = settingsSteps.filter((step) => !step.ready || step.ready());
    this.index = 0;
    this.isOpen = true;
    this.#afterClose = afterClose;
    // on <body>: the first-open veil spares only this
    this.#screen = mount(SetupScreen, {
      target: document.body,
      props: { walkthrough: this },
    });
    flushSync();
    document.documentElement.style.overflow = "hidden";
    veil(false);

    // Android's Back key: the previous screen (on the first one, it leaves the setup as it is)
    this.#stopBack = onBack(() => {
      if (this.isFirst) this.close();
      else this.back();
      return true;
    });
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
    unmount(this.#screen);
    this.#screen = undefined;
    this.isOpen = false;
    document.documentElement.style.overflow = "";
    markSetupDone();
    this.#stopBack?.();
    this.#afterClose?.();
  }
}

export const walkthrough = new Walkthrough();
