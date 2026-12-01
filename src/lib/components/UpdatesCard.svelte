<!-- Settings → Updates, the last thing in Settings: the "Install right away" switch, "Check for updates" and
     "Force update" -->
<script>
  import { onMount, tick } from "svelte";
  import { isFrench, updates, watchAppVersion } from "#lib/state/app.svelte.js";
  import SwitchRow from "./updates/SwitchRow.svelte";
  import Button from "./ui/Button.svelte";
  import Card from "./ui/Card.svelte";
  import SectionHeading from "./ui/SectionHeading.svelte";

  const text = isFrench
    ? {
        heading: "Mises à jour",
        installNow:
          "Installer tout de suite quand j'appuie sur Rechercher les mises à jour",
        installNowWhy:
          "Activé : une nouvelle version trouvée par votre recherche s'installe aussitôt. Désactivé : l'app dit seulement ce qu'elle a trouvé et attend que vous appuyiez sur Mettre à jour.",
        installedVersion: "Version installée : ",
        forceWhy:
          "Forcer réinstalle la toute dernière version, même si c'est déjà celle-ci (utile quand une mise à jour est restée bloquée).",
        check: "Rechercher les mises à jour",
        force: "Forcer la mise à jour",
        confirmForce: "Toucher encore pour réinstaller",
        busy: "Un instant…",
        answerAtTop: "La réponse s'affiche en haut de la fenêtre.",
        failed: "Ça n'a pas marché : ",
      }
    : {
        heading: "Updates",
        installNow: "Install right away when I press Check for updates",
        installNowWhy:
          "On: a new version found by a check you start yourself installs at once. Off: the app only says what it found and waits for you to press Update.",
        installedVersion: "You have ",
        forceWhy:
          "Force update downloads the newest version and installs it again, even when it's the one you have (handy when an update got stuck).",
        check: "Check for updates",
        force: "Force update",
        confirmForce: "Tap again to reinstall it",
        busy: "One moment…",
        answerAtTop: "The answer shows at the top of the window.",
        failed: "That didn't work: ",
      };

  let version = $state("");
  let message = $state("");
  let checking = $state(false);
  let forcing = $state(false);
  /** Force update was tapped once and waits a few seconds for the second tap */
  let armed = $state(false);
  let disarmTimer;
  let installing = false;

  /** presses the main screen's "Check for updates" button, which runs the check and shows the answer itself. While
   * that button says something else (checking, or the result for a moment afterwards) there is no check to start. */
  function pressMainCheckButton() {
    const button = document.getElementById("checkBtn");
    const label = button?.textContent.replace(/\s+/g, " ").trim() ?? "";
    if (!/^check for updates$/i.test(label)) return false;
    button.click();
    return true;
  }

  async function check() {
    checking = true;
    message = text.busy;
    await tick();
    message = pressMainCheckButton()
      ? text.answerAtTop
      : text.failed + "no update check in this copy.";
    checking = false;
  }

  // nothing in this app can reinstall itself on request
  async function forceUpdate() {
    return text.failed + "this copy can't install updates.";
  }

  /** what other features call to install what a check found */
  async function install() {
    if (installing) return "";
    installing = true;
    try {
      return await forceUpdate();
    } finally {
      installing = false;
    }
  }

  async function onforce() {
    clearTimeout(disarmTimer);
    if (!armed) {
      armed = true;
      disarmTimer = setTimeout(() => (armed = false), 4000);
      return;
    }
    armed = false;
    forcing = true;
    message = text.busy;
    message = await forceUpdate();
    forcing = false;
  }

  onMount(() => {
    updates.provide({ install });
    const stopWatching = watchAppVersion((shown) => (version = shown));
    return () => {
      stopWatching();
      clearTimeout(disarmTimer);
    };
  });
</script>

<!-- the name bar and the start setup find this card by its ids and the "sec" / "ag-row" classes -->
<Card id="ag-upd">
  <SectionHeading>{text.heading}</SectionHeading>
  <SwitchRow
    id="ag-upd-now"
    title={text.installNow}
    hint={text.installNowWhy}
    bind:checked={() => updates.installNow, (on) => updates.setInstallNow(on)}
  />
  <div class="ag-row">
    <div class="ag-t">
      <span id="ag-upd-v">
        {version && text.installedVersion + version}
      </span><small>{text.forceWhy}</small>
    </div>
  </div>
  <div class="actions">
    <Button
      class="ghost small"
      id="ag-upd-c"
      disabled={checking}
      onclick={check}
    >
      {text.check}
    </Button>
    <Button
      class="ghost small"
      id="ag-upd-f"
      disabled={forcing}
      onclick={onforce}
    >
      {armed ? text.confirmForce : text.force}
    </Button>
  </div>
  <div id="ag-upd-m">{message}</div>
</Card>

<style>
  .ag-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 2px 0 10px;
    flex-wrap: wrap;
  }
  .ag-t {
    flex: 1;
    min-width: 180px;
    font-size: 15px;
  }
  small {
    display: block;
    color: var(--dim, #9aa1ad);
    font-size: 12.5px;
    margin-top: 2px;
  }
  .actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  /* the shared Button has no small or stretching variant, and its element is outside this component's scope */
  .actions > :global(button) {
    flex: 1 1 180px;
    margin: 0;
    font-size: 13.5px;
  }
  #ag-upd-m {
    margin-top: 8px;
    font-size: 13px;
    opacity: 0.85;
    min-height: 1em;
  }
</style>
