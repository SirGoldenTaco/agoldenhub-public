<!-- The name bar: the app's name, version and platform in the top-left corner of the window, and "Check for updates"
     on the right. -->
<script>
  import { on } from "svelte/events";
  import { showCheckFeedback } from "./namebar/checkFeedback.js";
  import { ICON } from "./namebar/icon.js";
  import { placeInCorner } from "./namebar/placeInCorner.js";
  import { takeVersion } from "./namebar/versionLine.js";

  const userAgent = navigator.userAgent;
  const platform = /Android/i.test(userAgent)
    ? "Android"
    : /Electron/i.test(userAgent)
      ? "Windows"
      : "Web";

  let version = $state("");

  /** The button is the main screen's own element (with its listeners): it is moved here, never copied. */
  function adoptCheckButton(bar) {
    const slot = bar.querySelector(".agr");
    // a screen that draws itself again makes a new button, outside the bar: the old one up here goes
    const button = [...document.querySelectorAll("#checkBtn")].find(
      (candidate) => !bar.contains(candidate),
    );
    if (!button) return;
    slot.querySelector("#checkBtn")?.remove();
    slot.append(button);
  }

  /** keeps the bar in step with what the rest of the page draws, now or later */
  function followPage(bar) {
    let versionSeen = false;
    let pending = 0;

    function readVersion() {
      const line = document.getElementById("verbar");
      const found = line && takeVersion(line);
      if (!found) return;
      version = found;
      versionSeen = true;
    }
    function refresh() {
      readVersion();
      adoptCheckButton(bar);
      placeInCorner(bar);
    }
    refresh();

    const pageObserver = new MutationObserver((records) => {
      // the bar's own moving about, and the hiding of the version line, are not news
      const onlyOurs = records.every(
        (record) =>
          record.type === "attributes" &&
          (bar.contains(record.target) ||
            record.target.hasAttribute("data-agver")),
      );
      if (onlyOurs) return;
      // the first version shows at once (the screen from last time is drawn straight away)
      if (!versionSeen) readVersion();
      pending ||= setTimeout(() => {
        pending = 0;
        refresh();
      }, 150);
    });
    pageObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["hidden", "style", "class"],
    });
    // text size or theme changed
    const rootObserver = new MutationObserver(() => placeInCorner(bar));
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        "style",
        "class",
        "data-theme",
        "data-agtheme",
        "data-mode",
      ],
    });
    const stopResize = on(window, "resize", () => placeInCorner(bar));

    return () => {
      clearTimeout(pending);
      pageObserver.disconnect();
      rootObserver.disconnect();
      stopResize();
    };
  }

  // in the capture phase: the button's words are read before the main screen's own handler changes them
  function onclickcapture(event) {
    const button = event.target.closest?.("#agname > .agr > #checkBtn");
    if (button) showCheckFeedback(button);
  }
</script>

<svelte:document {onclickcapture} />

<div id="agname" {@attach followPage}>
  <img alt="" width="24" height="24" src={ICON} />
  <span>a<span class="agg">Golden</span>Hub</span>
  <!-- keyed: a new version is a new text node, which is what the Updates card's observer notices -->
  <span class="agv" hidden={!version}
    >{#key version}{version && `v${version}`}{/key}</span
  >
  <span class="agplatform">{platform}</span>
  <span class="agr"></span>
</div>

<style>
  #agname {
    --agname-gold: #e3b341;
    --agname-badge-line: rgba(227, 179, 65, 0.45);
    --agname-button-line: rgba(128, 128, 128, 0.45);
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    box-sizing: border-box;
    padding: 0 0 10px;
    font:
      800 18px/1.2 system-ui,
      -apple-system,
      "Segoe UI",
      Roboto,
      sans-serif;
    letter-spacing: 0.1px;
    color: #f3ecdc;
    position: relative;
    z-index: 2;
  }
  /* on a light page the text is dark and the gold darker, so every part stays readable; the theme is set on <html> */
  :global(html[data-agtheme="light"]) #agname {
    --agname-gold: #8a5a00;
    --agname-badge-line: rgba(138, 90, 0, 0.5);
    --agname-button-line: rgba(0, 0, 0, 0.28);
    color: #17120b;
  }
  img {
    border-radius: 6px;
    display: block;
  }
  .agg {
    color: var(--agname-gold);
  }
  .agv {
    font-size: 12px;
    font-weight: 700;
    color: var(--agname-gold);
    border: 1px solid var(--agname-badge-line);
    border-radius: 999px;
    padding: 2px 8px;
  }
  .agplatform {
    font-size: 12px;
    font-weight: 600;
    color: inherit;
    opacity: 0.7;
  }
  .agr {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  /* global: the button belongs to the main screen's markup and is moved in here. The ids outrank its owner's rules */
  #agname .agr > :global(#checkBtn) {
    margin: 0;
    font:
      600 13px/1.2 system-ui,
      -apple-system,
      "Segoe UI",
      Roboto,
      sans-serif;
    padding: 7px 12px;
    border-radius: 9px;
    background: transparent;
    color: inherit;
    border: 1px solid var(--agname-button-line);
    cursor: pointer;
    width: auto;
    min-width: 0;
    box-shadow: none;
  }
  /* global: the main screen's title repeats the name, and its button is up here, so nothing of it is left to show.
     !important: it must win over its owner's own rules for it */
  :global(main > h1) {
    display: none !important;
  }
</style>
