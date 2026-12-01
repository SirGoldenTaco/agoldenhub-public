<script>
  /** the small buttons of the update log and its Settings row (ui/Button has no such size)
   * @type {{ children: import("svelte").Snippet, [key: string]: any }} */
  let { children, ...rest } = $props();
</script>

<button type="button" class="mini" {...rest}>{@render children()}</button>

<style>
  button {
    font: inherit;
    font-weight: 600;
    font-size: 12.5px;
    padding: 4px 10px;
    margin: 4px 4px 0 0;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--card2);
    color: var(--text);
    cursor: pointer;
    white-space: nowrap;
    display: inline-block;
  }
  button:hover {
    border-color: var(--gold);
  }
  button:disabled {
    opacity: 0.5;
  }
</style>
