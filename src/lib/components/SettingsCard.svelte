<script>
  import { Card } from "#lib/components/ui/index.js";
  import DangerZone from "./DangerZone.svelte";
  import GeneralSettings from "./GeneralSettings.svelte";
  import UpdatesCard from "./UpdatesCard.svelte";
</script>

<Card id="settings">
  <GeneralSettings />
  <DangerZone />
  <UpdatesCard />
</Card>
