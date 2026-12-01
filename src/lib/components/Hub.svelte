<script>
  import { onMount } from "svelte";
  import { installHostApi } from "#lib/host.js";
  import { hub } from "#lib/state/hub.svelte.js";
  import { tabs } from "#lib/state/tabs.svelte.js";
  import AppsTab from "./AppsTab.svelte";
  import CheckProgress from "./CheckProgress.svelte";
  import Dialog from "./Dialog.svelte";
  import { inView, onPageChange, pollRunning } from "./hub/actions.js";
  import PullToCheck from "./hub/PullToCheck.svelte";
  import { prepareHub, runHub } from "./hub/start.js";
  import UpdateLog from "./hub/UpdateLog.svelte";
  import NameBar from "./NameBar.svelte";
  import SettingsTab from "./SettingsTab.svelte";
  import Tabs from "./Tabs.svelte";
  import TextSizeToast from "./TextSizeToast.svelte";
  import Toast from "./Toast.svelte";
  import VersionBar from "./VersionBar.svelte";

  installHostApi();
  prepareHub();

  onMount(runHub);
</script>

<svelte:window onfocus={() => pollRunning()} />
<svelte:document
  onchange={onPageChange}
  onvisibilitychange={() => inView() && pollRunning()}
/>

<NameBar />
<VersionBar />
<main>
  <Tabs />
  <div hidden={tabs.current !== "apps"}>
    <AppsTab />
    <p class="checked" id="checked">{hub.checkedText}</p>
  </div>
  <SettingsTab />
</main>
<Toast />
<TextSizeToast />
<Dialog />
<CheckProgress />
<UpdateLog />
<PullToCheck />

<style>
  main {
    padding: 14px 16px 40px;
    max-width: 900px;
    margin: 0 auto;
  }
  .checked {
    font-size: 13.5px;
    color: var(--muted);
  }
</style>
