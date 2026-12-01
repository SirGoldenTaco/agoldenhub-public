<script>
  import Button from "#lib/components/ui/Button.svelte";
  import { hub } from "#lib/state/hub.svelte.js";
  import {
    closeApp,
    locate,
    openApp,
    openFolder,
    openGitHub,
    setAdmin,
    uninstall,
    whatsNew,
  } from "./actions.js";
  import {
    adminApplies,
    appIconUrl,
    appStatus,
    isDesktop,
    versionLine,
  } from "./model.js";
  import Spinner from "./Spinner.svelte";
  import { install } from "./updating.js";

  /** @type {{ app: any }} */
  let { app } = $props();

  const platform = $derived(hub.info.platform);
  const desktop = $derived(isDesktop(platform));
  const status = $derived(appStatus(app, platform));
  const tiles = $derived(hub.view === "tiles");
  const open = $derived(tiles && hub.openTile === app.key);
  const busy = $derived(hub.busy[app.key]);
  const starting = $derived(hub.starting[app.key]);
  const progress = $derived(hub.progress[app.key]);
  const news = $derived(hub.whatsNew[app.key]);
  const adminOffered = $derived(adminApplies(app, platform));
  const adminGains = $derived((app.adminCan || []).length);
  const notHub = $derived(app.key !== "hub");

  const tooltip = $derived(
    tiles
      ? app.name +
          (open
            ? ""
            : ": click to open it" +
              (adminOffered && adminGains
                ? " (its buttons and Run as administrator)"
                : " (its buttons)"))
      : undefined,
  );

  const held = (action) => hub.held[app.key + ":" + action];

  // Tiles: a click anywhere but on a control opens the tile. Inside the pop-up nothing closes it but ✕, Esc or outside.
  function openTile(event) {
    if (!tiles || event.target.closest("button,a,input,label")) return;
    if (!open) hub.showTile(app.key);
  }
</script>

{#snippet newsBox()}
  <div class="wn">
    {#if news.kind === "nokey"}
      Add your Claude API key under <b>Settings → Claude</b> to use this.
    {:else if news.kind === "reading"}
      ✨ Claude is reading what changed…
    {:else if news.kind === "none"}
      No changes were listed between these versions.
    {:else if news.kind === "answer"}
      <!-- AGC.md escapes Claude's text (& < > ") before it adds its own <b>, <ul>, <li>, <h4> and <p> -->
      <b>✨ New in {news.version}</b>{@html news.html}
    {:else}
      <span class="bad">{news.message}</span>
    {/if}
  </div>
{/snippet}

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  class={[
    "card",
    {
      upd: status.kind === "upd",
      open,
      "in-grid": hub.view === "grid",
      "in-list": hub.view === "list",
      "in-tiles": tiles,
    },
  ]}
  data-card={app.key}
  title={tooltip}
  onclick={openTile}
>
  {#if tiles}<button
      type="button"
      class="tclose"
      data-tclose
      title="Close (Esc)"
      onclick={() => hub.closeTile()}
    >
      ✕
    </button>{/if}
  <div class="top">
    <div class="ic">
      {#if appIconUrl(app.key)}<img
          alt=""
          src={appIconUrl(app.key)}
        />{:else}{app.icon}{/if}
    </div>
    <div class="t"><b>{app.name}</b><small>{app.desc}</small></div>
    <span class={["pill", status.pill]}>{status.label}</span>
    {#if app.admin}<span
        class="admmark"
        title="Opens as administrator (Windows asks each time)"
      >
        Admin
      </span>{/if}
  </div>
  <!-- installing right now: the progress text stands in for the versions -->
  <p class="ver">
    {#if progress?.text}{progress.text}{:else}{#each versionLine(app, platform) as part, index (index)}{#if part.tag === "b"}<b>
            {part.text}
          </b>{:else if part.tag === "bad"}<span class="bad">
            {part.text}
          </span>{:else}{part.text}{/if}{/each}{/if}
  </p>
  <!-- Windows: "Run as administrator" (off at first); an app that gains nothing from it has no switch, only a line saying so -->
  {#if adminOffered && !adminGains}<p class="admno">
      Nothing gained from admin!
    </p>{/if}
  {#if adminOffered && adminGains}
    <label
      class="adm"
      title="Open it as administrator from aGoldenHub (Windows asks each time)"
    >
      <span>Run as administrator</span><span class="tg sm">
        <input
          type="checkbox"
          bind:checked={
            () => hub.adminSwitch[app.key] ?? !!app.admin,
            (on) => setAdmin(app.key, on)
          }
        /><i></i>
      </span>
    </label>
  {/if}
  {#if news && !news.atEnd}{@render newsBox()}{/if}
  {#if app.path}<p class="small muted path">{app.path}</p>{/if}
  <div class="acts">
    {#if app.here}
      {#if app.installed && notHub && app.running && !app.service}
        <Button
          variant="stop"
          data-a="stop"
          data-k={app.key}
          title="Close it the normal way"
          disabled={!!held("stop")}
          onclick={() => closeApp(app.key, "stop")}
        >
          {held("stop")?.label || "Stop"}
        </Button><Button
          data-a="forceClose"
          data-k={app.key}
          title="End it right away, if it's stuck or won't close"
          disabled={!!held("forceClose")}
          onclick={() => closeApp(app.key, "forceClose")}
        >
          {held("forceClose")?.label || "Force close"}
        </Button>
      {:else if app.installed && notHub}
        <Button
          data-a="open"
          data-k={app.key}
          class={starting && "starting"}
          disabled={starting}
          aria-busy={starting ? "true" : undefined}
          title={starting ? "Starting " + app.name + "…" : undefined}
          onclick={() => openApp(app.key)}
        >
          {#if starting}<Spinner />Starting…{:else}Open{/if}
        </Button>
      {/if}
      {#if status.kind === "upd"}
        <Button
          variant="gold"
          data-a="install"
          data-k={app.key}
          disabled={busy}
          onclick={() => install(app.key)}
        >
          {busy ? "Updating…" : "Update"}
        </Button><Button
          data-a="whatsnew"
          data-k={app.key}
          title="What changed since your version, in plain words (Claude)"
          onclick={() => whatsNew(app.key)}
        >
          ✨ What's new
        </Button>
      {/if}
      {#if status.kind === "none" && (app.latest || app.installUrl)}
        <Button
          variant="gold"
          data-a="install"
          data-k={app.key}
          disabled={busy}
          onclick={() => install(app.key)}
        >
          {busy ? "Installing…" : "Install"}
        </Button>
      {/if}
      {#if desktop && !app.fixedPlace}
        <Button
          data-a="locate"
          data-k={app.key}
          onclick={() => locate(app.key)}
        >
          {app.installed ? "Change location" : "I already have it…"}
        </Button>
      {/if}
      {#if desktop && app.installed && app.path}
        <Button
          data-a="folder"
          data-k={app.key}
          title={"Open the folder " + app.name + " is installed in"}
          onclick={() => openFolder(app.key, "folder")}
        >
          Open folder
        </Button><Button
          data-a="files"
          data-k={app.key}
          title={"Open the folder " + app.name + " saves its files in"}
          onclick={() => openFolder(app.key, "files")}
        >
          Files
        </Button>
      {/if}
      {#if app.installed && notHub}
        <Button
          variant="danger"
          data-a="uninstall"
          data-k={app.key}
          disabled={busy || !!held("uninstall")}
          onclick={() => uninstall(app.key)}
        >
          Uninstall
        </Button>
      {/if}
    {/if}
    <Button
      data-a="github"
      data-k={app.key}
      onclick={() => openGitHub(app.key)}
    >
      GitHub
    </Button>
  </div>
  {#if progress}<div class="bar">
      <i style:width={Math.max(3, +progress.pct || 0) + "%"}></i>
    </div>{/if}
  {#if news?.atEnd}{@render newsBox()}{/if}
</div>

<style>
  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 14px 16px;
    margin-bottom: 10px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .card.upd {
    border-color: var(--gold);
  }
  /* the name and its status share the first line; the description gets the full width under them, so nothing is squeezed
     into a narrow column */
  .top {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 12px;
    row-gap: 2px;
  }
  .top > .ic {
    grid-column: 1;
    grid-row: 1/3;
    align-self: start;
  }
  .top > .t {
    display: contents;
  }
  .top > .t > b {
    display: block;
    font-size: 17px;
    grid-column: 2;
    grid-row: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .top > .t > small {
    color: var(--muted);
    font-size: 13.5px;
    grid-column: 2/4;
    grid-row: 2;
    line-height: 1.4;
  }
  .top > .pill {
    grid-column: 3;
    grid-row: 1;
  }
  .ic {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--card2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex: none;
  }
  .ic img {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    display: block;
  }
  .pill {
    font-size: 12.5px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    background: var(--card2);
    color: var(--muted);
    white-space: nowrap;
    flex: none;
  }
  .pill.ok {
    color: var(--ok);
    background: #12301c;
  }
  .pill.upd {
    color: var(--ink);
    background: var(--gold);
  }
  .ver {
    font-size: 14px;
    color: var(--muted);
    margin: 10px 0 0;
  }
  .ver b {
    color: var(--text);
  }
  .bad {
    color: var(--bad);
  }
  .small {
    font-size: 13.5px;
  }
  .muted {
    color: var(--muted);
  }
  .path {
    margin: 4px 0 0;
  }
  .wn {
    margin-top: 10px;
    font-size: 14px;
    border-top: 1px solid var(--line);
    padding-top: 8px;
  }
  .acts {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 12px;
  }
  /* :global: the buttons are ui/Button's own elements. Opening an app: its button shows it's starting */
  .acts > :global(button.starting) {
    border: 2px solid var(--gold);
    animation: agpulse 1.1s ease-in-out infinite;
    cursor: progress;
    opacity: 1;
  }
  @keyframes agpulse {
    0%,
    100% {
      box-shadow: 0 0 0 1px rgba(227, 179, 65, 0.25);
    }
    50% {
      box-shadow:
        0 0 0 3px rgba(227, 179, 65, 0.55),
        0 0 16px rgba(227, 179, 65, 0.35);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .acts > :global(button.starting) {
      animation: none;
    }
  }
  .bar {
    height: 6px;
    background: var(--well, #0e1013);
    border-radius: 6px;
    overflow: hidden;
    margin-top: 10px;
  }
  .bar i {
    display: block;
    height: 100%;
    background: var(--gold);
    width: 0;
    transition: width 0.2s;
  }

  /* "Run as administrator" */
  .adm {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 10px 0 0;
    font-size: 13.5px;
    color: var(--muted);
    cursor: pointer;
    width: max-content;
    max-width: 100%;
  }
  .tg.sm {
    position: relative;
    width: 40px;
    height: 22px;
    flex: none;
  }
  .tg.sm input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .tg.sm i {
    position: absolute;
    inset: 0;
    background: #3a4250;
    border-radius: 20px;
    transition: 0.2s;
  }
  .tg.sm i::before {
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    left: 3px;
    top: 3px;
    background: #fff;
    border-radius: 50%;
    transition: 0.2s;
  }
  .tg.sm input:checked + i {
    background: var(--gold);
  }
  .tg.sm input:checked + i::before {
    transform: translateX(18px);
  }
  /* an app that gains nothing from running as administrator: no switch, this line */
  .admno {
    margin: 10px 0 0;
    font-size: 12px;
    color: var(--muted);
  }
  /* only Tiles shows the "Admin" mark and the ✕ of an opened tile */
  .admmark {
    display: none;
  }
  .tclose {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 4px 10px;
    font: inherit;
    font-weight: 600;
    font-size: 14px;
    border: 1px solid var(--line);
    background: var(--card2);
    color: var(--text);
    border-radius: 11px;
    cursor: pointer;
    white-space: nowrap;
  }
  .card:not(.open) .tclose {
    display: none;
  }

  /* Grid */
  .card.in-grid {
    margin: 0;
    display: flex;
    flex-direction: column;
  }
  .card.in-grid .acts {
    margin-top: auto;
    padding-top: 12px;
  }
  .card.in-grid .acts > :global(button) {
    padding: 6px 10px;
    font-size: 13.5px;
  }
  .card.in-grid .top > .t > b {
    grid-column: 2/4;
    white-space: normal;
  }
  .card.in-grid .top > .pill {
    grid-column: 2;
    grid-row: 3;
    justify-self: start;
    margin-top: 4px;
  }
  .card.in-grid .top > .ic {
    grid-row: 1/4;
  }
  .card.in-grid .top > .t > small {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .card.in-grid > p.small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* List */
  .card.in-list {
    display: grid;
    grid-template-columns: minmax(340px, 1fr) minmax(0, auto);
    align-items: center;
    column-gap: 12px;
    padding: 8px 12px;
    margin-bottom: 6px;
    border-radius: 12px;
  }
  .card.in-list > * {
    grid-column: 1;
  }
  .card.in-list > .acts {
    grid-column: 2;
    grid-row: 1/3;
    margin: 0;
    justify-content: flex-end;
  }
  .card.in-list > .wn,
  .card.in-list > .bar {
    grid-column: 1/-1;
  }
  .card.in-list .ic {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    font-size: 18px;
  }
  .card.in-list .top > .ic {
    grid-row: 1;
  }
  .card.in-list .top > .t > small,
  .card.in-list > p.small {
    display: none;
  }
  .card.in-list .top {
    grid-template-columns: auto minmax(0, max-content) auto;
    justify-content: start;
  }
  .card.in-list .top > .t > b {
    font-size: 15.5px;
  }
  .card.in-list .ver {
    margin: 2px 0 0 44px;
    font-size: 13px;
  }
  .card.in-list .acts > :global(button) {
    padding: 5px 10px;
    font-size: 13px;
  }
  .card.in-list .adm,
  .card.in-list .admno {
    margin: 2px 0 0 44px;
    font-size: 12.5px;
  }
  .card.in-list .admno {
    font-size: 11.5px;
  }
  @media (max-width: 700px) {
    .card.in-list {
      grid-template-columns: minmax(0, 1fr);
    }
    .card.in-list > .acts {
      grid-column: 1;
      grid-row: auto;
      margin-top: 8px;
      justify-content: flex-start;
    }
  }

  /* Tiles */
  .card.in-tiles {
    margin: 0;
    padding: 12px 8px;
    text-align: center;
    cursor: pointer;
  }
  .card.in-tiles:hover {
    border-color: var(--gold);
  }
  .card.in-tiles .top {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .card.in-tiles .top > .ic {
    align-self: center;
  }
  .card.in-tiles .ic {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    font-size: 30px;
  }
  /* one line: a long name ends in … (its full name is the tile's tooltip) */
  .card.in-tiles .top > .t > b {
    font-size: 14.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    overflow-wrap: normal;
  }
  .card.in-tiles .admmark {
    display: inline;
    font-size: 11px;
    color: var(--gold);
    border: 1px solid var(--gold);
    border-radius: 20px;
    padding: 1px 7px;
  }
  .card.in-tiles .pill {
    font-size: 11.5px;
    padding: 3px 8px;
  }
  .card.in-tiles:not(.open) .top > .t > small,
  .card.in-tiles:not(.open) > :not(.top):not(.bar),
  .card.in-tiles:not(.open) :is(.adm, .admno) {
    display: none;
  }
  /* clicking a tile opens it as a pop-up over the page (✕, Esc or a click outside closes it) */
  .card.in-tiles.open {
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 60;
    width: min(560px, 92vw);
    max-height: 88vh;
    overflow: auto;
    cursor: default;
    padding: 22px 20px 18px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    border-color: var(--gold);
  }
  .card.in-tiles.open .adm,
  .card.in-tiles.open .admno {
    margin: 10px auto 0;
    text-align: center;
  }
  .card.in-tiles.open .acts {
    justify-content: center;
  }
  .card.in-tiles.open .top > .t > b {
    white-space: normal;
  }
</style>
