// What the buttons of the Apps tab do, and keeping the list up to date.
import { AGC } from "#lib/claude/agc.js";
import { hub } from "#lib/state/hub.svelte.js";
import { overlays, toast } from "#lib/state/hub-overlays.svelte.js";
import { call } from "./bridge.js";
import { isDesktop, tidyVersion } from "./model.js";

export async function load(fresh) {
  try {
    const info = await call("status", { fresh: !!fresh });
    hub.receive(info);
    hub.error = null;
    hub.redraw();
    try {
      localStorage.setItem("hub.last", JSON.stringify(info));
    } catch (e) {}
  } catch (e) {
    hub.error = e.message;
  }
}

/* which apps are open: checked every 12 s while aGoldenHub is in view (on Windows: only while its window is the one
in front), right away when it comes back, and just after Open / Stop, so Open turns into Stop / Force close */
let polling = false,
  pollAgain = false;
export async function pollRunning() {
  if (!hub.apps.length) return;
  if (polling) {
    pollAgain = true;
    return;
  } // one is on its way: ask again once it's back (its answer may be from before)
  polling = true;
  try {
    const answer = await call("running", {});
    const running = new Set(answer.keys || []);
    let changed = false;
    hub.apps.forEach((app) => {
      const isRunning = running.has(app.key);
      if (!!app.running !== isRunning) {
        app.running = isRunning;
        changed = true;
      }
    });
    if (changed) hub.redraw();
  } catch (e) {
  } finally {
    polling = false;
    if (pollAgain) {
      pollAgain = false;
      pollRunning();
    }
  }
}

export const inView = () =>
  document.visibilityState === "visible" &&
  (!isDesktop(hub.info.platform) || document.hasFocus());

/** shows a failed button's reason */
async function guarded(action) {
  try {
    await action();
  } catch (err) {
    toast(err.message, 6000);
  }
}

/* Opening an app (the tiles at the top, Open on a card, the tile pop-up): right away its tile / button shows it's
starting and can't be pressed again; once its program is running, "aGoldenX is open"; nothing after 15 seconds, or No
in Windows' administrator prompt: it says so. Only this PC is asked (which apps run); nothing goes online. */
export async function openApp(key) {
  const app = hub.find(key);
  if (!app || hub.starting[key]) return;
  const end = (message, ms) => {
    delete hub.starting[key];
    hub.redraw();
    if (message) toast(message, ms || 6000, true);
  };
  const wasRunning = !!app.running;
  const before = app.last;
  app.last = Date.now(); // its tile goes right after the running ones at once
  hub.starting[key] = true;
  hub.redraw();
  let answer;
  try {
    answer = await call("open", { key });
  } catch (err) {
    app.last = before;
    end(app.name + " didn't start: " + err.message, 9000);
    return;
  }
  if (answer && answer.cancelled) {
    app.last = before;
    end("Cancelled in Windows' prompt: " + app.name + " wasn't opened.", 8000);
    return;
  }
  if (!isDesktop(hub.info.platform)) {
    end(answer && answer.note ? answer.note : "", 5000);
    return;
  } // the phone: Android opens it right away
  if (wasRunning || (answer && answer.front)) {
    end(answer && answer.note ? answer.note : app.name + " is open", 5000);
    pollRunning();
    return;
  }
  const startedAt = Date.now();
  while (Date.now() - startedAt < 15000) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    try {
      const running = await call("running", {});
      if ((running.keys || []).includes(key)) {
        app.running = true;
        end(app.name + " is open", 5000);
        pollRunning();
        return;
      }
    } catch (e) {}
  }
  end(
    app.name +
      " didn't start" +
      (answer && answer.note
        ? " (" + answer.note + ")"
        : " (nothing was running 15 seconds later)") +
      ".",
    10000,
  );
  pollRunning();
}

/** @param {"files" | "folder"} which the folder the app saves its files in, or the one it is installed in */
export const openFolder = (key, which) =>
  guarded(async () => {
    const answer = await call("folder", {
      key,
      kind: which === "files" ? "files" : "install",
    });
    if (answer && answer.note) toast(answer.note, 5000);
  });

export const openGitHub = (key) =>
  guarded(() =>
    call("link", {
      url: "https://github.com/SirGoldenTaco/" + hub.find(key).repo,
    }),
  );

export const locate = (key) =>
  guarded(async () => {
    await call("locate", { key });
    await load(false);
  });

/** @param {"pick" | "default"} choice */
export const setInstallDir = (choice) =>
  guarded(async () => {
    await call("settings", { installDir: choice });
    await load();
  });

/** greys a button out (with other words on it, if given) until it's done or the list is redrawn */
export function hold(id, label) {
  hub.held[id] = { disabled: true, label };
  return () => {
    if (hub.held[id]) hub.held[id].disabled = false;
  };
}

export const uninstall = (key) =>
  guarded(async () => {
    const release = hold(key + ":uninstall");
    const answer = await call("uninstall", { key }).finally(() => {
      release();
      delete hub.progress[key];
    });
    if (answer && answer.note) toast(answer.note, 6000);
    await load(false);
  });

/** @param {"stop" | "forceClose"} action */
export const closeApp = (key, action) =>
  guarded(async () => {
    const release = hold(
      key + ":" + action,
      action === "stop" ? "Stopping…" : "Closing…",
    );
    const answer = await call(action, { key }).finally(release);
    if (answer && answer.note) toast(answer.note, 5000);
    const app = hub.find(key);
    if (app && !(answer && answer.cancelled)) {
      app.running = false;
      hub.redraw();
    } // Open is back right away; the check below puts Stop back if it's still running
    await pollRunning();
  });

/* ✨ What's new: what changed between the version you have and the newest, put in plain words by Claude (with your
own key, Settings → Claude) from the changes' own descriptions */
export const whatsNew = (key) =>
  guarded(async () => {
    const app = hub.find(key);
    if (!app) return;
    // new on the card: added at its end; the next redraw puts it in its place above the buttons
    const show = (content) => {
      const atEnd = hub.whatsNew[key] ? hub.whatsNew[key].atEnd : true;
      hub.whatsNew[key] = { ...content, atEnd };
    };
    if (!AGC.ready()) {
      show({ kind: "nokey" });
      return;
    }
    show({ kind: "reading" });
    try {
      const answer = await call("changes", {
        repo: app.repo,
        from: tidyVersion(app.version),
        to: tidyVersion(app.latest),
      });
      const changes = answer.commits || [];
      if (!changes.length) {
        show({ kind: "none" });
        return;
      }
      const reply = await AGC.ask("agoldenhub", {
        model: "claude-haiku-5-5",
        max_tokens: 900,
        messages: [
          {
            role: "user",
            content:
              "These are the developer's notes for the changes in the app " +
              app.name +
              " between version " +
              tidyVersion(app.version) +
              " and " +
              tidyVersion(app.latest) +
              ":\n\n" +
              changes.join("\n---\n").slice(0, 30000) +
              "\n\nTell the app's user what's new for them, in plain words, as 3 to 8 short Markdown bullets (most useful first). Leave out internal or build-only changes.",
          },
        ],
      });
      show({
        kind: "answer",
        version: tidyVersion(app.latest),
        html: AGC.md(AGC.text(reply)),
      });
    } catch (error) {
      show({ kind: "error", message: error.message });
    }
  });

/** a card's "Run as administrator" switch was flipped: turning it on shows what it means and needs "Turn it on" */
export async function toggleAdmin(input) {
  const key = input.dataset.admin;
  hub.markAdminStale(key);
  const wanted = input.checked;
  if (wanted) {
    input.checked = false;
    const app = hub.find(key);
    if (!app) return;
    if (!(await overlays.askAdmin(app))) return;
    input.checked = true;
  }
  try {
    const answer = await call("settings", { admin: { key, on: wanted } });
    input.checked = !!answer.admin;
    const app = hub.find(key);
    if (app) app.admin = !!answer.admin;
    toast(
      answer.admin
        ? "It opens as administrator from here now (Windows asks each time)."
        : "It opens normally again.",
    );
  } catch (error) {
    input.checked = !input.checked;
    toast(error.message);
  }
}

// the switches in Settings, by id: the setting each one changes, and what's said then
const SETTING_SWITCHES = {
  s_notify: {
    setting: "notify",
    on: "You'll get a notification when an app has an update.",
    off: "Update notifications are off.",
  },
  s_startup: { setting: "startup" },
  s_use: { setting: "useTrack" },
  s_short: { setting: "shortcut" },
  s_menu: {
    setting: "menu",
    on: "Your installed apps are in the app menu now.",
    off: "aGoldenHub's entries are out of the app menu.",
  },
  s_root: {
    setting: "root",
    on: "Root installs are on: no more Android prompts.",
    off: "Root installs are off.",
    ms: 5000,
  },
  s_auto: {
    setting: "auto",
    on: "Your apps will update by themselves from now on.",
    off: "Automatic updates are off.",
    ms: 5000,
  },
};

/** every "change" in the page: the two kinds of switch above; after any other one too, the status is asked again */
export async function onPageChange(event) {
  const input = event.target;
  if (input.dataset && input.dataset.admin) return toggleAdmin(input);
  try {
    const entry = Object.hasOwn(SETTING_SWITCHES, input.id)
      ? SETTING_SWITCHES[input.id]
      : null;
    if (entry) {
      await call("settings", { [entry.setting]: input.checked });
      if (entry.on) toast(input.checked ? entry.on : entry.off, entry.ms);
    }
  } catch (err) {
    toast(err.message);
  }
  hub.markSettingsStale(); // a switch that didn't take goes back to what's really set
  load(false);
}
