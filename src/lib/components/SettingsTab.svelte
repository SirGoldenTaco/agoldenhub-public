<script>
  import ClaudeCard from "./ClaudeCard.svelte";
  import DisplayCard from "./DisplayCard.svelte";
  import SettingsCard from "./SettingsCard.svelte";
  import SetupCard from "./SetupCard.svelte";
</script>

<!-- the Settings tab, in the order the cards show -->
<div data-ag-settings>
  <SettingsCard />
  <ClaudeCard />
  <DisplayCard />
  <SetupCard />
</div>
