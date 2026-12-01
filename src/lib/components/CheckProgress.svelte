<script>
  import { checkScreen } from "#lib/state/hub-overlays.svelte.js";
  import Button from "./ui/Button.svelte";

  const focus = (button) => button.focus();
</script>

<!-- "Checking for updates": covers the whole app until the check (and any updates it found) are done -->
<div id="chk" class={{ done: checkScreen.done }} hidden={!checkScreen.open}>
  <div class="in">
    <div class="sp"></div>
    <h2 id="chkT">{checkScreen.title}</h2>
    <p class="ln" id="chkA">
      {#if checkScreen.appsLine}Apps: {#if checkScreen.appsLine.bold}<b>
            {checkScreen.appsLine.bold}
          </b>{/if}{checkScreen.appsLine.rest}{/if}
    </p>
    <p class="ln" id="chkN">{checkScreen.note}</p>
    <div class="bar" id="chkBar" hidden={!checkScreen.barShown}>
      <i style:width={checkScreen.barWidth}></i>
    </div>
    {#if checkScreen.answer}
      <div class="choice">
        <Button
          variant="gold"
          data-c="all"
          onclick={() => checkScreen.answer?.(true)}
          {@attach focus}
        >
          Update all
        </Button><Button
          data-c="later"
          onclick={() => checkScreen.answer?.(false)}
        >
          Later
        </Button>
      </div>
    {/if}
  </div>
</div>

<style>
  #chk {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    background: var(--bg);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    text-align: center;
  }
  #chk[hidden] {
    display: none;
  }
  .in {
    max-width: 520px;
    width: 100%;
  }
  .sp {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    border: 5px solid var(--card2);
    border-top-color: var(--gold);
    margin: 0 auto 22px;
    animation: chkspin 0.9s linear infinite;
  }
  #chk.done .sp {
    animation: none;
    border-color: var(--ok);
  }
  @keyframes chkspin {
    to {
      transform: rotate(360deg);
    }
  }
  h2 {
    margin: 0 0 14px;
    font-size: 24px;
    color: var(--gold, #e3b341);
  }
  .ln {
    color: var(--muted);
    font-size: 15px;
    margin: 6px 0;
    min-height: 1.4em;
  }
  .ln b {
    color: var(--text);
  }
  .bar {
    height: 8px;
    background: var(--well, #0e1013);
    border-radius: 6px;
    overflow: hidden;
    margin: 18px auto 0;
    max-width: 380px;
  }
  .bar[hidden] {
    display: none;
  }
  .bar i {
    display: block;
    height: 100%;
    background: var(--gold);
    width: 0;
    transition: width 0.2s;
  }
  .choice {
    display: flex;
    gap: 10px;
    justify-content: center;
    margin-top: 20px;
  }
</style>
