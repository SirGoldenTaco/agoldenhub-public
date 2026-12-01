<script>
  import ClaudeCard from "./ClaudeCard.svelte";
  import DisplayCard from "./DisplayCard.svelte";
</script>

<!-- the Settings tab: #settings is drawn by src/lib/legacy/hub.js; the start setup, Danger zone and Updates cards
     add themselves to it -->
<div data-ag-settings>
  <div class="card" id="settings"></div>
  <ClaudeCard />
  <DisplayCard />
</div>
