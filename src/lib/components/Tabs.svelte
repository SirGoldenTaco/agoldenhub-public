<script>
  /* Apps | Settings. body.set shows the Settings cards (styles/hub.css); the tab on screen is in state/tabs.svelte.js,
     which Back and the start setup change too. */
  import { tabs } from "#lib/state/tabs.svelte.js";

  const TABS = [
    { id: "apps", label: "Apps" },
    { id: "set", label: "Settings" },
  ];

  $effect(() => {
    document.body.classList.toggle("set", tabs.current === "set");
  });
</script>

<div id="tabs">
  {#each TABS as tab (tab.id)}
    <button
      type="button"
      class={{ on: tabs.current === tab.id }}
      onclick={() => tabs.show(tab.id)}
    >
      {tab.label}
    </button>
  {/each}
</div>

<style>
  #tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 12px;
  }
  #tabs button {
    flex: 1;
    font: inherit;
    font-weight: 600;
    font-size: 14.5px;
    background: var(--card);
    color: var(--dim, #9aa1ad);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 10px 6px;
    cursor: pointer;
    white-space: nowrap;
  }
  #tabs button.on {
    background: var(--gold);
    color: #1b1503;
    border-color: var(--gold);
  }
</style>
