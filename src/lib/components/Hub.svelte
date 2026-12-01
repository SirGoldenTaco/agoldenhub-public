<script>
  import { mount, onMount, tick, unmount } from "svelte";
  import { startLegacy } from "#lib/legacy/index.js";
  import { hub } from "#lib/state/hub.svelte.js";
  import AppsTab from "./AppsTab.svelte";
  import CheckProgress from "./CheckProgress.svelte";
  import Dialog from "./Dialog.svelte";
  import { inView, onPageChange, pollRunning } from "./hub/actions.js";
  import PullToCheck from "./hub/PullToCheck.svelte";
  import SettingsRows from "./hub/SettingsRows.svelte";
  import { prepareHub, runHub } from "./hub/start.js";
  import UpdateLog from "./hub/UpdateLog.svelte";
  import HubHeader from "./HubHeader.svelte";
  import NameBar from "./NameBar.svelte";
  import SettingsTab from "./SettingsTab.svelte";
  import Tabs from "./Tabs.svelte";
  import Toast from "./Toast.svelte";
  import VersionBar from "./VersionBar.svelte";

  prepareHub();

  onMount(() => {
    // the Settings card keeps an empty spot for the app rows
    const rows = mount(SettingsRows, {
      target: document.getElementById("settings-rows"),
    });
    const stop = runHub();
    // the scripts in src/lib/legacy find the page by its ids, so they start once it is all on screen
    tick().then(startLegacy);
    return () => {
      stop();
      unmount(rows);
    };
  });
</script>

<svelte:window onfocus={() => pollRunning()} />
<svelte:document
  onchange={onPageChange}
  onvisibilitychange={() => inView() && pollRunning()}
/>

<NameBar />
<VersionBar />
<main>
  <HubHeader />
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

<style>
  .checked {
    font-size: 13.5px;
    color: var(--muted);
  }
</style>
