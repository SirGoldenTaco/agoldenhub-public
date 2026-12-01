// The list of apps and everything the Apps tab (and the app rows of Settings) shows about it.
import {
  VIEWS,
  ago,
  appStatus,
  launcherOrder,
  listOrder,
  tidyVersion,
} from "#lib/components/hub/model.js";

const VIEW_KEY = "hub.view";
function readView() {
  try {
    const saved = localStorage.getItem(VIEW_KEY);
    return VIEWS.some((view) => view.value === saved) ? saved : "cards";
  } catch (e) {
    return "cards";
  }
}

class HubStore {
  /** the last answer to "status", as it came (its apps are kept, and changed, in `apps`) */
  info = $state.raw({});
  apps = $state([]);
  /** why the last "status" failed; null when it didn't */
  error = $state(null);

  /** has a list arrived at least once? Until then: "Loading…", and no view buttons or setting rows */
  drawn = $state(false);
  /** the time "Last checked … ago" is counted from; moved on regularly by start.js */
  now = $state(Date.now());

  view = $state(readView());
  /** Tiles view: the key of the app opened as a pop-up */
  openTile = $state("");
  /** what the search box holds */
  search = $state("");

  /** key -> { pct, text } while installing or uninstalling */
  progress = $state({});
  /** key -> true while installing */
  busy = $state({});
  /** key -> true from pressing Open until its program runs */
  starting = $state({});
  /** key -> what the "✨ What's new" part of its card says */
  whatsNew = $state({});
  /** "key:action" -> { label? }: a pressed button, greyed out (with other words on it) until its action is done */
  held = $state({});
  /** key -> what the card's "Run as administrator" switch shows while it differs from what is set (asking, saving) */
  adminSwitch = $state({});

  /** what the list is filtered by */
  query = $derived(this.search.trim().toLowerCase());
  launcherApps = $derived(launcherOrder(this.apps));
  listedApps = $derived(listOrder(this.apps, this.info.platform, this.query));
  updatable = $derived(
    this.apps.filter(
      (app) => appStatus(app, this.info.platform).kind === "upd",
    ),
  );
  /** nothing asked of GitHub yet (first start, background checks off): one line says how to see what can be installed */
  nothingAsked = $derived(
    !!this.apps.length &&
      !this.info.checkedAt &&
      !this.apps.some((app) => app.latest || app.latestError),
  );

  /** "Last checked 5 min ago.", or "" before the first check */
  checkedText = $derived.by(() => {
    this.now; // ago() reads the clock itself: this makes the line follow it
    return this.info.checkedAt
      ? "Last checked " + ago(this.info.checkedAt) + "."
      : "";
  });

  #tidy = $derived(tidyVersion(this.info.version || ""));
  #isNumber = $derived(/^\d+(\.\d+)+$/.test(this.#tidy));
  #phoneNote = $derived(
    this.info.platform === "android" ? "pull down to check for updates" : "",
  );
  /** "1.2", or "" while there is none (or it is not a number) */
  version = $derived(this.#isNumber ? this.#tidy.replace(/\.0$/, "") : "");
  /** the line under the name bar: what else there is to say (a phone: how to check), or all of it when there is no version */
  versionLine = $derived(
    this.#isNumber
      ? this.#phoneNote.charAt(0).toUpperCase() + this.#phoneNote.slice(1)
      : "aGoldenHub " +
          this.#tidy +
          (this.#phoneNote ? " · " + this.#phoneNote : ""),
  );

  find(key) {
    return this.apps.find((app) => app.key === key);
  }

  /** a new answer to "status" */
  receive(info) {
    this.info = info;
    this.apps = info.apps || [];
    this.drawn = true;
    if (this.openTile && !this.find(this.openTile)) this.openTile = "";
    // a "✨ What's new" that was added at the end of its card moves to its place above the buttons
    for (const entry of Object.values(this.whatsNew)) entry.atEnd = false;
  }

  setView(view) {
    this.view = view;
    this.openTile = "";
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch (e) {}
  }

  showTile(key) {
    this.openTile = key;
  }

  closeTile() {
    this.openTile = "";
  }
}

export const hub = new HubStore();
