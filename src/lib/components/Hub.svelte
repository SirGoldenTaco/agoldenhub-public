<script>
  import { onMount } from "svelte";
  import { startLegacy } from "#lib/legacy/index.js";
  import AppsTab from "./AppsTab.svelte";
  import CheckProgress from "./CheckProgress.svelte";
  import Dialog from "./Dialog.svelte";
  import HubHeader from "./HubHeader.svelte";
  import NameBar from "./NameBar.svelte";
  import SettingsTab from "./SettingsTab.svelte";
  import Tabs from "./Tabs.svelte";
  import Toast from "./Toast.svelte";
  import VersionBar from "./VersionBar.svelte";

  // the markup below is static; the scripts in src/lib/legacy find it by id and draw into it, so they start once it is on screen
  onMount(() => {
    startLegacy();
  });
</script>

<NameBar />
<VersionBar />
<main>
  <HubHeader />
  <Tabs />
  <AppsTab />
  <SettingsTab />
  <p class="small muted" id="checked"></p>
</main>
<Toast />
<Dialog />
<CheckProgress />
