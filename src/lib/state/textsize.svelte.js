// Text size: the zoom of the whole page (Ctrl + / Ctrl - / Ctrl 0, Ctrl + mouse wheel, and the A− A+ row).
import { on } from "svelte/events";

const STORAGE_KEY = "agolden-textsize";
const STEPS = [0.75, 0.85, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8];
const TOAST_MS = 1200;
const WHEEL_PAUSE_MS = 90;

function readZoom() {
  try {
    return parseFloat(localStorage.getItem(STORAGE_KEY)) || 1;
  } catch {
    return 1;
  }
}

class TextSize {
  zoom = $state(readZoom());
  /** null until the first change (there is no toast yet), then whether the toast is showing */
  toastVisible = $state(null);
  #toastTimer = 0;

  get percent() {
    return `${Math.round(this.zoom * 100)}%`;
  }

  /** Zooms the page and remembers the size. Done at once, not in an effect: other code measures the zoom. */
  apply() {
    document.documentElement.style.zoom = this.zoom;
    // for CSS that wants a size on screen, not in zoomed pixels: calc(10px / var(--text-zoom, 1))
    document.documentElement.style.setProperty("--text-zoom", this.zoom);
    try {
      localStorage.setItem(STORAGE_KEY, this.zoom);
    } catch {}
  }

  bigger() {
    this.#step(1);
  }

  smaller() {
    this.#step(-1);
  }

  reset() {
    this.#change(1);
  }

  /**
   * @param {string} key a KeyboardEvent's `key`, pressed together with Ctrl
   * @param {string} [code] its `code`, for the number pad
   * @returns {boolean} whether it is one of the text size keys
   */
  key(key, code) {
    if (key === "+" || key === "=" || code === "NumpadAdd") this.bigger();
    else if (key === "-" || key === "_" || code === "NumpadSubtract")
      this.smaller();
    else if (key === "0" || code === "Numpad0") this.reset();
    else return false;
    return true;
  }

  /**
   * Ctrl + / Ctrl - / Ctrl 0 and Ctrl + mouse wheel, anywhere on the page. Started once, by src/lib/host.js.
   * @returns {() => void} stops listening
   */
  listen() {
    let lastWheelStep = 0;
    const stopKeys = on(
      document,
      "keydown",
      (event) => {
        if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
        if (this.key(event.key, event.code)) event.preventDefault();
      },
      { capture: true },
    );
    // passive: false, or the browser's own zoom could not be stopped
    const stopWheel = on(
      window,
      "wheel",
      (event) => {
        if (!event.ctrlKey) return;
        event.preventDefault();
        const now = Date.now();
        if (now - lastWheelStep < WHEEL_PAUSE_MS) return;
        lastWheelStep = now;
        if (event.deltaY < 0) this.bigger();
        else this.smaller();
      },
      { capture: true, passive: false },
    );
    return () => {
      stopKeys();
      stopWheel();
    };
  }

  /** one step up (+1) or down (-1) from the step closest to the current size */
  #step(direction) {
    let nearest = 0;
    for (let index = 0; index < STEPS.length; index++)
      if (
        Math.abs(STEPS[index] - this.zoom) <
        Math.abs(STEPS[nearest] - this.zoom)
      )
        nearest = index;
    const next = Math.max(0, Math.min(STEPS.length - 1, nearest + direction));
    this.#change(STEPS[next]);
  }

  /** a change the user asked for: applied, then announced by the toast */
  #change(zoom) {
    this.zoom = zoom;
    this.apply();
    this.toastVisible = true;
    clearTimeout(this.#toastTimer);
    this.#toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, TOAST_MS);
  }
}

export const textSize = new TextSize();
