<script>
  // "Text size 110%" for a moment after each change, on every tab (the A− A+ row itself is in Settings → Display)
  import { textSize } from "#lib/state/textsize.svelte.js";
</script>

{#if textSize.toastVisible !== null}
  <div class="agts-toast" style:opacity={textSize.toastVisible ? 1 : 0}>
    Text size {textSize.percent}
  </div>
{/if}

<style>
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
