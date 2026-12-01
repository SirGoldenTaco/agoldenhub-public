<script>
  import { onMount } from "svelte";
  import { on } from "svelte/events";
  import { textSize } from "#lib/state/textsize.svelte.js";
  import { clearOfBottomBars } from "./textsize/clearOfBottomBars.js";

  const WHEEL_PAUSE_MS = 90;
  let lastWheelStep = 0;

  /** @param {KeyboardEvent} event */
  function onKeydown(event) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    if (textSize.key(event.key, event.code)) event.preventDefault();
  }

  /** @param {WheelEvent} event */
  function onWheel(event) {
    if (!event.ctrlKey) return;
    event.preventDefault();
    const now = Date.now();
    if (now - lastWheelStep < WHEEL_PAUSE_MS) return;
    lastWheelStep = now;
    if (event.deltaY < 0) textSize.bigger();
    else textSize.smaller();
  }

  /** the toast shows on every tab, so it cannot stay inside the Display card, which is hidden outside Settings */
  function moveToBody(node) {
    document.body.appendChild(node);
    return () => node.remove();
  }

  onMount(() => {
    textSize.apply();
    // called by the desktop app (desktop/main.js), which takes Ctrl + / - / 0 before the page sees them
    window.agTextSize = {
      bigger: () => textSize.bigger(),
      smaller: () => textSize.smaller(),
      reset: () => textSize.reset(),
      key: (key) => textSize.key(key),
    };
    // not <svelte:window>: a wheel listener there is passive unless told otherwise, and could not stop the browser's zoom
    return on(window, "wheel", onWheel, { capture: true, passive: false });
  });
</script>

<svelte:document onkeydowncapture={onKeydown} />

<div id="textsize-slot">
  <div class="agts" {@attach clearOfBottomBars}>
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

{#if textSize.toastVisible !== null}
  <div
    class="agts-toast"
    style:opacity={textSize.toastVisible ? 1 : 0}
    {@attach moveToBody}
  >
    Text size {textSize.percent}
  </div>
{/if}

<style>
  .agts {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    /* !important also wins over the inline margin-bottom that clearOfBottomBars sets, as it always has here */
    margin: 0 !important;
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
  .agts-toast {
    position: fixed;
    left: 50%;
    bottom: 22px;
    transform: translateX(-50%);
    z-index: 2147483647;
    padding: 8px 16px;
    border-radius: 999px;
    background: #17120bee;
    color: #f6cd70;
    border: 1px solid #96702e;
    font:
      700 14px system-ui,
      sans-serif;
    pointer-events: none;
    transition: opacity 0.2s;
  }
</style>
