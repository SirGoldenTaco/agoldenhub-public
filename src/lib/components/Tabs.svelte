<script>
  /* Apps | Settings. body.set shows the Settings cards (styles/hub.css). Other code presses these buttons too (Back,
     the start setup), so the class changes at once. */
  const TABS = [
    { id: "apps", label: "Apps" },
    { id: "set", label: "Settings" },
  ];
  let current = $state("apps");

  function show(tab) {
    document.body.classList.toggle("set", tab === "set");
    if (tab === "set") scrollTo(0, 0);
    current = tab;
  }
</script>

<div id="tabs">
  {#each TABS as tab (tab.id)}
    <button
      type="button"
      data-tab={tab.id}
      class={{ on: current === tab.id }}
      onclick={() => show(tab.id)}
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
