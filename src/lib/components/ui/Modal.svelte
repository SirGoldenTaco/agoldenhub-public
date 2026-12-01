<script>
  /** the app's own pop-up (instead of the system's white message boxes): ✕, Esc or a click outside close it
   * @type {{ title: string, onclose: () => void, id?: string, children: import("svelte").Snippet,
   *          actions?: import("svelte").Snippet }} */
  let { title, onclose, id, children, actions } = $props();
  const titleId = $props.id();

  function onkeydowncapture(event) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    onclose();
  }

  // gives the focus back to whatever had it before the pop-up
  function restoreFocus() {
    const before = document.activeElement;
    return () => before?.focus?.();
  }
</script>

<svelte:document {onkeydowncapture} />

<div
  class="backdrop"
  {id}
  role="dialog"
  aria-modal="true"
  aria-labelledby={titleId}
  tabindex="-1"
  {@attach restoreFocus}
  onclick={(event) => event.target === event.currentTarget && onclose()}
  onkeydown={() => {}}
>
  <div class="box">
    <button
      type="button"
      class="close"
      title="Close (Esc)"
      aria-label="Close"
      onclick={onclose}>✕</button
    >
    <h2 id={titleId}>{title}</h2>
    <div class="body">{@render children()}</div>
    {#if actions}<div class="actions">{@render actions()}</div>{/if}
  </div>
</div>

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .box {
    position: relative;
    background: var(--card);
    color: var(--text);
    border: 1px solid var(--gold);
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    width: min(560px, 100%);
    max-height: 88vh;
    overflow: auto;
    padding: 22px 20px 18px;
  }
  h2 {
    margin: 0 34px 12px 0;
    font-size: 18px;
    color: var(--gold, #e3b341);
  }
  .body {
    font-size: 14px;
    line-height: 1.5;
  }
  .actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    flex-wrap: wrap;
    margin-top: 16px;
  }
  .close {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 4px 10px;
    font: 600 14px/inherit system-ui;
    background: var(--card2);
    color: var(--text);
    border: 1px solid var(--line);
    border-radius: 11px;
    cursor: pointer;
  }
</style>
