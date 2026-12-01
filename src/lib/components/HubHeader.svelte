<script>
  import { hub } from "#lib/state/hub.svelte.js";
  import { checkFromButton } from "./hub/updating.js";

  // Written straight onto the button, not through the template: the name bar moves it into its own row and changes
  // its style and words too. Phone: no button, pull down instead.
  function hideOnPhone(button) {
    if (hub.draws)
      button.style.display = hub.info.platform === "android" ? "none" : "";
  }
</script>

<h1>
  <span>a<b>Golden</b>Hub</span><span class="sp"></span><button
    type="button"
    id="checkBtn"
    onclick={(event) => checkFromButton(event.currentTarget)}
    {@attach hideOnPhone}
  >
    Check for updates
  </button>
</h1>

<style>
  h1 {
    font-size: 22px;
    margin: 4px 0 14px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  h1 b {
    color: var(--gold);
  }
  .sp {
    flex: 1;
  }
  button {
    font: inherit;
    font-weight: 600;
    font-size: 14.5px;
    border: 1px solid var(--line);
    background: var(--card2);
    color: var(--text);
    border-radius: 11px;
    padding: 8px 13px;
    cursor: pointer;
    white-space: nowrap;
    display: inline-block;
  }
  button:disabled {
    opacity: 0.5;
  }
</style>
