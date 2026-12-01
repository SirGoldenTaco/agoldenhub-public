// Installing, "Update all", checking for updates, and the log of what they did.
import { updates } from "#lib/state/app.svelte.js";
import { hub } from "#lib/state/hub.svelte.js";
import {
  checkScreen,
  overlays,
  toast,
} from "#lib/state/hub-overlays.svelte.js";
import { hold, load } from "./actions.js";
import { call } from "./bridge.js";

/** installs or updates one app. `all`: part of "Update all", which says what happened itself.
@returns {Promise<{ ok: boolean, skipped?: boolean, note: string }>} */
export async function install(key, all) {
  hub.busy[key] = true;
  hub.redraw();
  let result;
  try {
    const answer = await call("install", { key, all: !!all });
    result = {
      ok: answer.ok !== false,
      skipped: !!answer.skipped,
      note: answer.note || "",
    };
    if (answer.note && !all) toast(answer.note, 6000);
  } catch (e) {
    result = { ok: false, note: e.message };
    if (!all) toast(e.message, 7000);
  }
  delete hub.busy[key];
  delete hub.progress[key];
  await load(false);
  return result;
}

// "Update all": one app at a time, each finished (installed or failed) before the next starts. aGoldenHub goes last,
// because updating it restarts it, which would cut off whatever was still going. A failed one gets a second try.
let updatingAll = false;
export async function updateAll() {
  if (updatingAll) return;
  updatingAll = true;
  const wanted = [...hub.updatable];
  const others = wanted.filter((app) => app.key !== "hub"),
    ownApp = wanted.find((app) => app.key === "hub");
  const done = [],
    skipped = [],
    failed = [];
  try {
    for (let pass = 0; pass < 2; pass++) {
      const list =
        pass === 0 ? others : failed.splice(0).map((failure) => failure.app);
      for (let i = 0; i < list.length; i++) {
        const app = list[i];
        toast(
          (pass ? "Trying again: " : "Updating ") +
            app.name +
            (list.length > 1
              ? " (" + (i + 1) + " of " + list.length + ")"
              : "") +
            "…",
          600000,
        );
        const result = await install(app.key, true);
        if (result.skipped) skipped.push(app.name + " (" + result.note + ")");
        else if (result.ok) done.push(app.name);
        else failed.push({ app, note: result.note });
      }
      if (!failed.length) break;
    }
    const parts = [];
    if (done.length) parts.push("Updated: " + done.join(", ") + ".");
    if (skipped.length) parts.push("Not now: " + skipped.join("; "));
    if (failed.length)
      parts.push(
        "Didn't update: " +
          failed
            .map((failure) => failure.app.name + " (" + failure.note + ")")
            .join("; "),
      );
    if (ownApp) parts.push("aGoldenHub updates last and restarts now.");
    const summary = parts.join(" ") || "Nothing to update.";
    try {
      await call("updateLog", { note: summary });
    } catch (e) {}
    if (ownApp) {
      try {
        localStorage.setItem(
          "hub.lastAll",
          JSON.stringify({ at: Date.now(), text: summary }),
        );
      } catch (e) {}
    }
    toast(summary, ownApp ? 8000 : 15000);
    if (ownApp) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      await install("hub", true);
    }
  } finally {
    updatingAll = false;
  }
}

/** the "Update all" button above the list */
export async function updateAllFromBar() {
  hold("all");
  try {
    await updateAll();
  } catch (err) {
    toast(err.message, 6000);
  }
}

const unreachable = () =>
  hub.apps.filter(
    (app) => app.latestError && /reach GitHub|answered 5/.test(app.latestError),
  );

/** the "Apps: ..." line of the check screen */
function checkResult(unchecked, found) {
  if (hub.error !== null) return { bold: "", rest: "couldn't be checked" };
  if (unchecked.length)
    return {
      bold: "",
      rest:
        unchecked.length === hub.apps.filter((app) => !app.selfUpdates).length
          ? "couldn't reach GitHub (check your connection)"
          : "couldn't check " + unchecked.map((app) => app.name).join(", "),
    };
  if (found.length)
    return {
      bold: found.length + " update" + (found.length > 1 ? "s" : "") + " found",
      rest: ": " + found.map((app) => app.name).join(", "),
    };
  return { bold: "", rest: "up to date" };
}

let checking = false;
export async function checkAll() {
  if (checking) return;
  checking = true;
  checkScreen.show();
  let go = false; // updating now?
  try {
    await load(true);
    let unchecked = unreachable();
    if (unchecked.length || hub.error !== null) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      await load(true);
      unchecked = unreachable();
    }
    const found = [...hub.updatable],
      count = found.length;
    checkScreen.appsLine = checkResult(unchecked, found);
    if (count) {
      // "Install right away when I press Check for updates" (Settings → Updates) on: they're installed here and now, and the
      // screen stays until the last one is done. Off: shown, and nothing is downloaded until you press Update all.
      go = updates.shouldInstallNow();
      if (!go) {
        checkScreen.title =
          count > 1 ? count + " updates found" : "1 update found";
        go = await checkScreen.offerUpdate();
      }
      if (go) {
        checkScreen.title =
          "Updating " + (count > 1 ? count + " apps" : found[0].name) + "…";
        await updateAll();
        const left = hub.updatable.length;
        checkScreen.barShown = false;
        checkScreen.title = left
          ? "Some updates didn't go through"
          : "Everything is updated";
      } else checkScreen.title = "Later: nothing was downloaded";
    } else
      checkScreen.title =
        hub.error !== null || unchecked.length
          ? "Couldn't check everything"
          : "Everything is up to date";
    checkScreen.done = true;
    await new Promise((resolve) => setTimeout(resolve, go ? 4500 : 2200)); // long enough to read the result
  } finally {
    checkScreen.hide();
    checking = false;
  }
}

/** "Check for updates". The words and the fading are written straight onto the button: the name bar moves it into its
own row and writes on it too. */
export async function checkFromButton(button) {
  if (checking) return;
  button.disabled = true;
  button.style.transition = "opacity .3s";
  button.style.opacity = "1";
  button.textContent = "Checking for updates…";
  try {
    await checkAll();
  } finally {
    button.disabled = false;
    const title = checkScreen.title;
    button.textContent = /up to date/i.test(title)
      ? "✓ Up to date"
      : /is updated/i.test(title)
        ? "✓ Updated"
        : /^Later/.test(title)
          ? "Updates found (not downloaded)"
          : "Couldn't check everything";
    setTimeout(() => {
      button.style.opacity = "0";
      setTimeout(() => {
        button.textContent = "Check for updates";
        button.style.opacity = "1";
      }, 300);
    }, 2500);
  }
}

/** the "Clear the log" button in Settings */
export async function clearUpdateLog(button) {
  button.disabled = true;
  try {
    await call("updateLog", { clear: true });
    toast("The update log is cleared.");
  } catch (e) {
    toast(e.message);
  }
  button.disabled = false;
}

export async function showUpdateLog() {
  let text = "";
  try {
    text = await call("updateLog", {});
  } catch (e) {
    text = e.message;
  }
  overlays.updateLog = {
    text: String(text || "Nothing yet: it fills in at the next update."),
  };
}

/** the "Clear the log" button of the open update log */
export async function clearOpenUpdateLog() {
  const log = overlays.updateLog;
  try {
    await call("updateLog", { clear: true });
    log.text = "Cleared. It fills in again at the next update.";
  } catch (e) {
    toast(e.message);
  }
}
