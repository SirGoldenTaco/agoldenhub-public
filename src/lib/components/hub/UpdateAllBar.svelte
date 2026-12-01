<script>
  import Button from "#lib/components/ui/Button.svelte";
  import { hub } from "#lib/state/hub.svelte.js";
  import { updateAllFromBar } from "./updating.js";

  const count = $derived(hub.updatable.length);
</script>

<div class="card" id="allbar" hidden={!count}>
  {#if count}
    <div class="t">
      <b>⬆️ {count} update{count > 1 ? "s" : ""} ready</b><small>
        {hub.updatable.map((app) => app.name).join(", ")}
      </small>
    </div>
    <Button
      variant="gold"
      data-a="all"
      disabled={hub.held.all?.disabled}
      onclick={updateAllFromBar}
    >
      Update all
    </Button>
  {/if}
</div>

<style>
  #allbar {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #2c2410;
    border: 1px solid var(--gold);
    border-radius: 16px;
    padding: 14px 16px;
    margin-bottom: 10px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  #allbar[hidden] {
    display: none;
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
    color: var(--muted);
    font-size: 13.5px;
  }
</style>
