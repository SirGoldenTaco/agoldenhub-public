<script>
  import { hub } from "#lib/state/hub.svelte.js";
  import SegmentedControl from "./ui/SegmentedControl.svelte";
  import AppList from "./hub/AppList.svelte";
  import Launcher from "./hub/Launcher.svelte";
  import { VIEWS } from "./hub/model.js";
  import UpdateAllBar from "./hub/UpdateAllBar.svelte";

  let typing;
  function oninput() {
    clearTimeout(typing);
    typing = setTimeout(() => hub.redraw(), 60);
  }

  function onkeydown(event) {
    if (event.key !== "Escape" || !event.currentTarget.value) return;
    // emptied right away: the page's own Esc handler, further up, reads the box
    event.currentTarget.value = "";
    hub.search = "";
    hub.redraw();
  }
</script>

<Launcher />
<UpdateAllBar />
<p class="small bad" id="err" hidden={hub.error === null}>{hub.error}</p>
<div id="appbar">
  <input
    type="search"
    id="appQ"
    placeholder="Search apps"
    aria-label="Search apps"
    bind:value={hub.search}
    {oninput}
    {onkeydown}
  />
  <SegmentedControl
    id="viewSw"
    label="How the apps are shown"
    options={hub.drawn ? VIEWS : []}
    value={hub.view}
    dataAttribute="data-view"
    onselect={(view) => hub.setView(view)}
  />
</div>
<p class="small muted" id="hint" hidden={!hub.nothingAsked}>
  {#if hub.nothingAsked}
    {hub.info.platform === "android"
      ? "Pull down to see what you can install."
      : "Press Check for updates to see what you can install."}
  {/if}
</p>
<AppList />

<style>
  .small {
    font-size: 13.5px;
  }
  .muted {
    color: var(--muted);
  }
  .bad {
    color: var(--bad);
  }
  #hint {
    margin: 0 2px 10px;
  }
  /* the apps list's bar: a search box and four ways to show it */
  #appbar {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }
  #appQ {
    flex: 1 1 200px;
    min-width: 0;
    background: var(--card);
    color: inherit;
    border: 1px solid var(--line);
    border-radius: 11px;
    padding: 9px 12px;
    font: inherit;
  }
  /* the border the light theme gave every text field */
  :global(html[data-agtheme="light"]) #appQ {
    border-color: #c9ced6;
  }
  #appQ:focus {
    outline: none;
    border-color: var(--gold);
  }
</style>
