<script>
  import { onMount } from "svelte";
  import { installHostApi } from "#lib/host.js";
  import { hub, tabs } from "#lib/state/index.js";
  import { PullToCheck, UpdateLog, inView, onHostChange, pollRunning, prepareHub, runHub } from "#lib/components/hub/index.js";
  import { walkthrough } from "#lib/components/setup/index.js";
  import AppsTab from "./AppsTab.svelte";
  import CheckProgress from "./CheckProgress.svelte";
  import Dialog from "./Dialog.svelte";
  import NameBar from "./NameBar.svelte";
  import SettingsTab from "./SettingsTab.svelte";
  import SetupScreen from "./setup/SetupScreen.svelte";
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
  onchange={onHostChange}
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
{#if walkthrough.isOpen}
  <SetupScreen {walkthrough} />
{/if}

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
