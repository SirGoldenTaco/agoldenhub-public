<script>
  import { hub } from "#lib/state/hub.svelte.js";

  // a space holds the line's height until the first answer; then it shows only what the name bar does not say
  const words = $derived(hub.drawn ? hub.versionLine : "\u00a0");
</script>

<!-- the line above the title: on a phone how to check for updates -->
<div id="verbar" hidden={!words}>{words}</div>

<style>
  #verbar {
    text-align: center;
    font-size: 12.5px;
    color: var(--muted);
    padding: 10px 16px 0;
  }
</style>
