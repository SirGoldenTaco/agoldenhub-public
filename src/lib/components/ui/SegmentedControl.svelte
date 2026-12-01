<script>
  /** a row of buttons, one of them chosen: the app list's view switch ("view") and the theme picker ("theme")
   * @type {{ options: { value: string, label: string }[], value: string, onselect: (value: string) => void,
   *          label: string, variant?: "view" | "theme", dataAttribute?: string, id?: string }} */
  let {
    options,
    value,
    onselect,
    label,
    variant = "view",
    dataAttribute = "data-value",
    id,
  } = $props();
</script>

<div
  class={variant === "view" ? "vsw" : "agth"}
  role="group"
  aria-label={label}
  {id}
>
  {#each options as option (option.value)}
    <button
      type="button"
      class={{ on: option.value === value }}
      aria-pressed={option.value === value}
      {...{ [dataAttribute]: option.value }}
      onclick={() => onselect(option.value)}>{option.label}</button
    >
  {/each}
</div>

<style>
  div {
    display: inline-flex;
    overflow: hidden;
    flex: none;
    border: 1px solid var(--line, #2c3038);
  }
  button {
    font: inherit;
    font-weight: 600;
    border: 0;
    border-radius: 0;
    cursor: pointer;
    white-space: nowrap;
  }
  button + button {
    border-left: 1px solid var(--line, #2c3038);
  }
  .vsw {
    border-radius: 11px;
  }
  .vsw button {
    background: var(--card);
    color: var(--muted);
    padding: 8px 12px;
    font-size: 13.5px;
  }
  .vsw button.on {
    background: var(--gold);
    color: var(--ink);
  }
  .agth {
    border-radius: 8px;
  }
  .agth button {
    background: transparent;
    color: var(--text, var(--fg, #eceef2));
    padding: 7px 13px;
    font-size: 14px;
  }
  .agth button.on {
    background: var(--gold, var(--accent, #e3b341));
    color: var(--gold-ink, var(--ink, var(--on-accent, #1b1503)));
  }
</style>
