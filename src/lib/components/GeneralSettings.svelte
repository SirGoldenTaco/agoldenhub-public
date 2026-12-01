<script>
  import { SettingsRows } from "#lib/components/hub/index.js";
  import TrayHost from "./TrayHost.svelte";
</script>

<!-- the app's own settings rows, then what the desktop app adds under them -->
<SettingsRows />
<TrayHost />
