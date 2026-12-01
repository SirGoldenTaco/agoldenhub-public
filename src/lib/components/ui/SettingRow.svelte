<script>
  /** a Settings row: name (with an explanation under it) on the left, its control on the right
   * @type {{ title: string, hint?: string, id?: string, children?: import("svelte").Snippet }} */
  let { title, hint, id, children } = $props();
</script>

<div class="ag-row" {id}>
  <div class="ag-t">
    {title}{#if hint}<small>{hint}</small>{/if}
  </div>
  {@render children?.()}
</div>

<style>
  .ag-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    flex-wrap: wrap;
  }
  .ag-t {
    flex: 1;
    min-width: 180px;
    font-size: 15px;
  }
  .ag-t small {
    display: block;
    color: var(--dim, #9aa1ad);
    font-size: 12.5px;
    margin-top: 2px;
  }
</style>
