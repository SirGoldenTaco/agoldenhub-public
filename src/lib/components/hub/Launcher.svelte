<script>
  import { hub } from "#lib/state/hub.svelte.js";
  import { openApp } from "./actions.js";
  import { appIconUrl } from "./model.js";
  import Spinner from "./Spinner.svelte";
</script>

{#snippet icon(app)}
  {#if appIconUrl(app.key)}<img alt="" src={appIconUrl(app.key)} />{:else}<span>
      {app.icon}
    </span>{/if}
{/snippet}

<!-- one tap opens any aGolden app installed on this device -->
<div id="launch">
  {#each hub.launcherApps as app (app.key)}
    {@const starting = hub.starting[app.key]}
    <button
      type="button"
      data-a="open"
      data-k={app.key}
      class={{ starting, run: !starting && app.running }}
      disabled={starting}
      aria-busy={starting ? "true" : undefined}
      title={starting
        ? "Starting " + app.name + "…"
        : app.running
          ? app.name + " is running: bring it up"
          : "Open " + app.name}
      onclick={() => openApp(app.key)}
    >
      {@render icon(app)}{#if starting}<small>
          <Spinner />Starting…
        </small>{:else}{app.name}{/if}
    </button>
  {/each}
</div>

<style>
  #launch {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  #launch button {
    font: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    white-space: normal;
    min-width: 0;
    overflow-wrap: normal;
    overflow: hidden;
    font-size: 11.5px;
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
    text-decoration: none;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--card);
    color: var(--text);
    cursor: pointer;
  }
  #launch button:disabled {
    opacity: 0.5;
  }
  #launch button span {
    font-size: 26px;
  }
  /* running right now */
  #launch button.run {
    border: 2px solid #e3b341;
    box-shadow:
      0 0 0 1px rgba(227, 179, 65, 0.25),
      0 0 14px rgba(227, 179, 65, 0.18);
    padding: 9px 3px;
  }
  /* opening an app: the tile shows it's starting until its window is up */
  #launch button.starting {
    border: 2px solid var(--gold);
    animation: agpulse 1.1s ease-in-out infinite;
    cursor: progress;
    opacity: 1;
  }
  #launch button img {
    width: 34px;
    height: 34px;
    border-radius: 8px;
  }
  @keyframes agpulse {
    0%,
    100% {
      box-shadow: 0 0 0 1px rgba(227, 179, 65, 0.25);
    }
    50% {
      box-shadow:
        0 0 0 3px rgba(227, 179, 65, 0.55),
        0 0 16px rgba(227, 179, 65, 0.35);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    #launch button.starting {
      animation: none;
    }
  }
</style>
