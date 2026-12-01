// What shows over the page: the toast, the "Checking for updates" screen, the administrator question, the update log.

class Toast {
  message = $state("");
  shown = $state(false);
  closable = $state(false);
  #timer;

  show(message, ms, closable) {
    // while the check screen covers the page, messages go on it
    if (checkScreen.open) {
      checkScreen.note = message;
      return;
    }
    this.closable = !!closable;
    this.message = message;
    this.shown = true;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => (this.shown = false), ms || 3500);
  }

  close() {
    clearTimeout(this.#timer);
    this.shown = false;
    this.closable = false;
  }
}

class CheckScreen {
  open = $state(false);
  done = $state(false);
  title = $state("Checking for updates…");
  /** the "Apps: ..." line: an optional bold start, then the rest; null: the line is empty */
  appsLine = $state.raw(null);
  note = $state("");
  barShown = $state(false);
  barWidth = $state(null);
  /** set while "Update all" / "Later" are offered */
  answer = $state.raw(null);

  show() {
    this.open = true;
    this.done = false;
    this.title = "Checking for updates…";
    this.appsLine = { bold: "", rest: "asking GitHub…" };
    this.note = "";
    this.barShown = false;
  }

  hide() {
    this.open = false;
  }

  progress(pct) {
    this.barShown = true;
    this.barWidth = Math.max(3, pct) + "%";
  }

  /** @returns {Promise<boolean>} true: "Update all" */
  offerUpdate() {
    return new Promise((resolve) => {
      this.answer = (updateAll) => {
        this.answer = null;
        resolve(updateAll);
      };
    });
  }
}

class Overlays {
  /** the "Run it as administrator?" question: { name, can, answer(yes) } */
  adminQuestion = $state.raw(null);
  /** the update log while it's open: { text } */
  updateLog = $state(null);

  /** @returns {Promise<boolean>} true for "Turn it on"; ✕, Esc, Cancel or a click outside -> false */
  askAdmin(app) {
    return new Promise((resolve) => {
      this.adminQuestion = {
        name: app.name,
        can: app.adminCan || [],
        answer: (yes) => {
          this.adminQuestion = null;
          resolve(yes);
        },
      };
    });
  }
}

export const toastState = new Toast();
export const checkScreen = new CheckScreen();
export const overlays = new Overlays();

export const toast = (message, ms, closable) =>
  toastState.show(message, ms, closable);
