// The state of the Danger zone card. Each button is pressed 3 times before the app is asked to do anything.

/**
 * @import { DangerAction, DangerBridge, DangerInfo } from "./bridge.js"
 * @import { DangerTexts } from "./texts.js"
 */

const PRESSES_NEEDED = 3;
const DISARM_AFTER_MS = 5000;

/**
 * The buttons this app can offer, in the order they show.
 *
 * @param {DangerInfo} info
 * @param {DangerTexts} texts
 * @returns {{ action: DangerAction, label: string, why: string }[]}
 */
function offeredActions(info, texts) {
  const can = info.can || {};
  /** @type {{ action: DangerAction, label: string, why: string }[]} */
  const offered = [];
  if (can.reset)
    offered.push({
      action: "reset",
      label: texts.reset,
      why: texts.resetWhy,
    });
  if (can.uninstall)
    offered.push({
      action: "uninstall",
      label: info.android ? texts.uninstallAndroid : texts.uninstall,
      why: info.android ? texts.uninstallAndroidWhy : texts.uninstallWhy,
    });
  if (can.uninstallAll)
    offered.push({
      action: "uninstallAll",
      label: texts.uninstallAll,
      why: texts.uninstallAllWhy,
    });
  return offered;
}

class DangerButton {
  #pressesLeft = $state(PRESSES_NEEDED);
  /** the app has been asked and hasn't answered yet (its own pop-up is up) */
  isRunning = $state(false);
  #disarmTimer;
  #opening;
  #action;
  #label;
  #bridge;
  #texts;

  /**
   * @param {DangerOpening} opening
   * @param {{ action: DangerAction, label: string, why: string }} offered
   * @param {DangerBridge} bridge
   * @param {DangerTexts} texts
   */
  constructor(opening, { action, label, why }, bridge, texts) {
    this.#opening = opening;
    this.#action = action;
    this.#label = label;
    this.why = why;
    this.#bridge = bridge;
    this.#texts = texts;
  }

  get isArmed() {
    return this.#pressesLeft < PRESSES_NEEDED;
  }

  get text() {
    return this.isArmed
      ? this.#texts.pressMore(this.#pressesLeft)
      : this.#label;
  }

  press() {
    // the disabled attribute only reaches the DOM a moment later, so it's checked here too
    if (this.isRunning) return;
    clearTimeout(this.#disarmTimer);
    this.#pressesLeft--;
    if (this.#pressesLeft > 0) {
      this.#disarmTimer = setTimeout(() => this.disarm(), DISARM_AFTER_MS);
      return;
    }
    this.disarm();
    this.isRunning = true;
    this.#opening.message = "";
    Promise.resolve(this.#bridge.run(this.#action)).then(
      (result) => {
        // the app asks in its own pop-up; nothing happens on a No
        this.isRunning = false;
        if (result && result.ok === false && !result.cancelled && result.note)
          this.#opening.message = result.note;
      },
      (error) => {
        this.isRunning = false;
        this.#opening.message =
          this.#texts.failed + ((error && error.message) || error);
      },
    );
  }

  disarm() {
    clearTimeout(this.#disarmTimer);
    this.#pressesLeft = PRESSES_NEEDED;
  }
}

/** What's under the heading, from one time the card is opened to the next */
class DangerOpening {
  /** @type {DangerButton[]} */
  buttons = $state.raw([]);
  /** why the last action didn't happen */
  message = $state("");

  /**
   * @param {DangerInfo} info
   * @param {DangerBridge} bridge
   * @param {DangerTexts} texts
   */
  offer(info, bridge, texts) {
    this.buttons = offeredActions(info, texts).map(
      (offered) => new DangerButton(this, offered, bridge, texts),
    );
  }

  dispose() {
    for (const button of this.buttons) button.disarm();
  }
}

export class DangerCard {
  isOpen = $state(false);
  /**
   * Made anew each time the card opens (all buttons ready, no message), so a late answer from an earlier opening
   * changes nothing on screen. Null until the first time.
   *
   * @type {DangerOpening | null}
   */
  opening = $state.raw(null);
  /** @type {DangerInfo | null} what the app said it can do, once it has answered */
  #info = null;
  #bridge;
  #texts;

  /**
   * @param {DangerBridge} bridge
   * @param {DangerTexts} texts
   */
  constructor(bridge, texts) {
    this.#bridge = bridge;
    this.#texts = texts;
  }

  toggle() {
    this.isOpen = !this.isOpen;
    if (!this.isOpen) return;
    this.dispose();
    const opening = new DangerOpening();
    this.opening = opening;
    const info = this.#info ? Promise.resolve(this.#info) : this.#bridge.info();
    info.then(
      (answer) => {
        this.#info = answer || { can: {} };
        opening.offer(this.#info, this.#bridge, this.#texts);
      },
      () => {}, // no buttons this time; asked again at the next opening
    );
  }

  /** stops the pending timers */
  dispose() {
    this.opening?.dispose();
  }
}
