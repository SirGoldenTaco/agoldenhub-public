<script>
  import DangerZone from "./DangerZone.svelte";
  import SettingsRows from "./hub/SettingsRows.svelte";
  import UpdatesCard from "./UpdatesCard.svelte";
</script>

<div class="card" id="settings">
  <!-- the app rows; in a box of their own, so that rows added while the start setup has lent them show up there too -->
  <div id="settings-rows" style="display: contents"><SettingsRows /></div>
  <!-- the tray switches and folder rows, injected by the desktop app (desktop/tray.js, spot set in desktop/main.js) -->
  <div id="settings-host" style="display: contents"></div>
  <DangerZone />
  <UpdatesCard />
</div>
