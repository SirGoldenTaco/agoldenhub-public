<script>
  /** @type {{ highlighted?: boolean, class?: any, children?: import("svelte").Snippet, [key: string]: any }} */
  let { highlighted = false, class: extraClass, children, ...rest } = $props();
</script>

<div class={["card", highlighted && "upd", extraClass]} {...rest}>
  {@render children?.()}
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
</style>
