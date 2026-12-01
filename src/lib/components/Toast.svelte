<script>
  import { toastState } from "#lib/state/hub-overlays.svelte.js";
</script>

<div
  id="toast"
  class={{ show: toastState.shown, closable: toastState.closable }}
>
  {#if toastState.closable}<span>{toastState.message}</span><button
      type="button"
      class="tx"
      title="Close"
      aria-label="Close"
      onclick={() => toastState.close()}
    >
      ✕
    </button>{:else}{toastState.message}{/if}
</div>

<style>
  #toast {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: 20px;
    max-width: 560px;
    margin: 0 auto;
    background: var(--card2, #2b313b);
    color: var(--text);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 12px 14px;
    opacity: 0;
    transform: translateY(10px);
    transition: 0.2s;
    pointer-events: none;
    z-index: 50;
  }
  #toast.show {
    opacity: 1;
    transform: none;
  }
  #toast.closable {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    border-color: var(--gold);
  }
  #toast.closable > span {
    flex: 1;
  }
  .tx {
    font: inherit;
    font-weight: 600;
    font-size: 13px;
    border: 1px solid var(--line);
    background: var(--card2);
    color: var(--text);
    border-radius: 11px;
    padding: 2px 9px;
    cursor: pointer;
    white-space: nowrap;
    flex: none;
  }
</style>
