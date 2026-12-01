<script>
  import { textSize } from "#lib/state/textsize.svelte.js";
</script>

<div id="textsize-slot">
  <div class="agts">
    <span>Text size</span>
    <button
      type="button"
      aria-label="Smaller text"
      onclick={() => textSize.smaller()}>A−</button
    >
    <!-- a plain span, as it has always been: a click shortcut next to the two buttons -->
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <span class="v" title="Back to 100%" onclick={() => textSize.reset()}
      >{textSize.percent}</span
    >
    <button
      type="button"
      aria-label="Bigger text"
      onclick={() => textSize.bigger()}>A+</button
    >
  </div>
</div>

<style>
  .agts {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin: 0;
    padding: 6px 10px;
    font:
      600 13px/1.2 system-ui,
      sans-serif;
    width: max-content;
    max-width: 100%;
    border: 1px solid var(--line, #2c3038);
    border-radius: 999px;
    background: transparent;
  }
  /* the Display card's row already says "Text size" */
  .agts > span:first-child {
    display: none;
  }
  button {
    all: unset;
    cursor: pointer;
    min-width: 34px;
    height: 30px;
    padding: 0 8px;
    border-radius: 999px;
    text-align: center;
    font-weight: 800;
    color: #17120b;
    background: linear-gradient(#f6cd70, #d49a3e);
  }
  button:active {
    transform: scale(0.95);
  }
  .v {
    min-width: 44px;
    text-align: center;
    color: var(--text, var(--fg, #eceef2));
  }
</style>
