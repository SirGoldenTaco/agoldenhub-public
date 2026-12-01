<script>
  /** one of the app rows of Settings, in the same look (.sw, .t) as the rows the desktop app adds under them
   * @type {{ title: string, hint: string, children: import("svelte").Snippet }} */
  let { title, hint, children } = $props();
</script>

<div class="sw">
  <div class="t"><b>{title}</b><small>{hint}</small></div>
  {@render children()}
</div>

<style>
  /* every one keeps its line, the last one too: more rows follow (the tray switches, the cards below) */
  .sw {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid var(--line);
  }
  .sw:last-child {
    border-bottom: 1px solid var(--line);
  }
  .t {
    flex: 1;
    min-width: 0;
  }
  .t b {
    display: block;
    font-size: 17px;
  }
  .t small {
    display: block;
    color: var(--muted);
    font-size: 13.5px;
  }
</style>
