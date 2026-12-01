<script>
  import { overlays } from "#lib/state/hub-overlays.svelte.js";
  import MiniButton from "./MiniButton.svelte";
  import { clearOpenUpdateLog } from "./updating.js";

  const close = () => (overlays.updateLog = null);

  // opens at the newest lines
  function toBottom(lines) {
    lines.scrollTop = lines.scrollHeight;
  }
</script>

{#if overlays.updateLog}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div
    class="backdrop"
    onclick={(event) => event.target === event.currentTarget && close()}
  >
    <div class="box">
      <div class="head">
        <b>Update log (newest at the bottom, the last 500 lines)</b><MiniButton
          data-x="clear"
          style="margin-right: 6px"
          onclick={clearOpenUpdateLog}
        >
          Clear the log
        </MiniButton><MiniButton data-x="close" onclick={close}>
          Close
        </MiniButton>
      </div>
      <pre {@attach toBottom}>{overlays.updateLog.text}</pre>
    </div>
  </div>
{/if}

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
    background: var(--card, #1e2127);
    border: 1px solid var(--gold, #e3b341);
    border-radius: 12px;
    max-width: 900px;
    width: 100%;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
  }
  .head {
    display: flex;
    align-items: center;
    padding: 10px 14px;
  }
  .head b {
    flex: 1;
  }
  pre {
    margin: 0;
    padding: 10px 14px;
    overflow: auto;
    font-size: 12px;
    white-space: pre-wrap;
  }
</style>
