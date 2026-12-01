<script>
  import { hub } from "#lib/state/hub.svelte.js";

  // Written again at every redraw, straight into the element: the name bar reads the version here, then takes this
  // line's words over or hides it.
  function writeVersion(line) {
    if (hub.draws) line.textContent = hub.versionText;
  }
</script>

<!-- the app's version line above the title -->
<div id="verbar" {@attach writeVersion}>&nbsp;</div>

<style>
  #verbar {
    text-align: center;
    font-size: 12.5px;
    color: var(--muted);
    padding: 10px 16px 0;
  }
</style>
