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

  /** has the list been shown at least once? Until then: "Loading…", and no view buttons or setting rows */
  drawn = $state(false);
  /** goes up at each redraw(), for the texts that are written again every time */
  draws = $state(0);

  view = $state(readView());
  /** Tiles view: the key of the app opened as a pop-up */
  openTile = $state("");
  /** what the search box holds, and (from the next redraw) what the list is filtered by */
  search = $state("");
  query = $state("");

  /** key -> { pct, text } while installing or uninstalling */
  progress = $state({});
  /** key -> true while installing */
  busy = $state({});
  /** key -> true from pressing Open until its program runs */
  starting = $state({});
  /** key -> what the "✨ What's new" part of its card says */
  whatsNew = $state({});
  /** "key:action" -> { disabled, label? }: how a pressed button looks until the next redraw */
  held = $state({});
  /** key -> number; a new one makes the card's "Run as administrator" switch again, showing what's really set */
  adminRevision = $state({});
  /** the same, for the switches in Settings */
  settingsRevision = $state(0);

  /** "1.2", or "" while there is none (or it is not a number) */
  version = $state("");
  /** the line under the name bar: what else there is to say (a phone: how to check), or all of it when there is no version */
  versionLine = $state("");
  checkedText = $state("");

  #staleAdmin = new Set();
  #staleSettings = false;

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

  find(key) {
    return this.apps.find((app) => app.key === key);
  }

  receive(info) {
    this.info = info;
    this.apps = info.apps || [];
  }

  /** brings what's on screen up to date with what is known now: the filter, the "checked ... ago" line, and buttons or
  switches that were changed by hand */
  redraw() {
    this.drawn = true;
    if (this.openTile && !this.find(this.openTile)) this.openTile = "";
    this.query = this.search.trim().toLowerCase();
    this.held = {};
    for (const entry of Object.values(this.whatsNew)) entry.atEnd = false;
    for (const key of this.#staleAdmin)
      this.adminRevision[key] = (this.adminRevision[key] || 0) + 1;
    this.#staleAdmin.clear();
    if (this.#staleSettings) this.settingsRevision++;
    this.#staleSettings = false;
    const info = this.info;
    this.checkedText = info.checkedAt
      ? "Last checked " + ago(info.checkedAt) + "."
      : "";
    const tidy = tidyVersion(info.version || "");
    const isNumber = /^\d+(\.\d+)+$/.test(tidy);
    const phoneNote =
      info.platform === "android" ? "pull down to check for updates" : "";
    this.version = isNumber ? tidy.replace(/\.0$/, "") : "";
    this.versionLine = isNumber
      ? phoneNote.charAt(0).toUpperCase() + phoneNote.slice(1)
      : "aGoldenHub " + tidy + (phoneNote ? " · " + phoneNote : "");
    this.draws++;
  }

  markAdminStale(key) {
    this.#staleAdmin.add(key);
  }

  markSettingsStale() {
    this.#staleSettings = true;
  }

  setView(view) {
    this.view = view;
    this.openTile = "";
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch (e) {}
    this.redraw();
  }

  showTile(key) {
    this.openTile = key;
    this.redraw();
  }

  closeTile() {
    this.openTile = "";
    this.redraw();
  }
}

export const hub = new HubStore();
