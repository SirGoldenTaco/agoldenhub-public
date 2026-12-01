<script>
  import { onMount } from "svelte";
  import { hub } from "#lib/state/hub.svelte.js";
  import AppsTab from "./AppsTab.svelte";
  import CheckProgress from "./CheckProgress.svelte";
  import Dialog from "./Dialog.svelte";
  import { inView, onHostChange, pollRunning } from "./hub/actions.js";
  import PullToCheck from "./hub/PullToCheck.svelte";
  import { prepareHub, runHub } from "./hub/start.js";
  import UpdateLog from "./hub/UpdateLog.svelte";
  import NameBar from "./NameBar.svelte";
  import SettingsTab from "./SettingsTab.svelte";
  import SetupScreen from "./setup/SetupScreen.svelte";
  import { walkthrough } from "./setup/walkthrough.svelte.js";
  import Tabs from "./Tabs.svelte";
  import TextSizeToast from "./TextSizeToast.svelte";
  import Toast from "./Toast.svelte";
  import VersionBar from "./VersionBar.svelte";

  prepareHub();

  onMount(runHub);
</script>

<svelte:window onfocus={() => pollRunning()} />
<svelte:document
  onchange={onHostChange}
  onvisibilitychange={() => inView() && pollRunning()}
/>

<NameBar />
<VersionBar />
<main>
  <Tabs />
  <AppsTab />
  <SettingsTab />
  <p class="checked" id="checked">{hub.checkedText}</p>
</main>
<Toast />
<Dialog />
<CheckProgress />
<UpdateLog />
<PullToCheck />
<TextSizeToast />
{#if walkthrough.isOpen}
  <SetupScreen {walkthrough} />
{/if}

<style>
  .checked {
    font-size: 13.5px;
    color: var(--muted);
  }
</style>
