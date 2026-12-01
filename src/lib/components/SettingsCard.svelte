<script>
  import DangerZone from "./DangerZone.svelte";
  import UpdatesCard from "./UpdatesCard.svelte";
</script>

<div class="card" id="settings">
  <!-- the app rows, mounted by Hub.svelte -->
  <div id="settings-rows" style="display: contents"></div>
  <!-- the tray switches and folder rows, injected by the desktop app (desktop/tray.js, spot set in desktop/main.js) -->
  <div id="settings-host" style="display: contents"></div>
  <DangerZone />
  <UpdatesCard />
</div>
