<!-- Settings → Start setup, after the Display card; it also opens the start setup by itself the first time -->
<script>
  import { onMount } from "svelte";
  import { startFirstRun } from "./setup/firstRun.js";
  import { texts } from "./setup/texts.js";
  import { isSetupDone, walkthrough } from "./setup/walkthrough.svelte.js";
  import Button from "./ui/Button.svelte";
  import Card from "./ui/Card.svelte";
  import SectionHeading from "./ui/SectionHeading.svelte";

  onMount(() => {
    window.agSetup = {
      start: () => {
        walkthrough.start();
      },
      done: isSetupDone,
    };
    return startFirstRun(walkthrough);
  });
</script>

<!-- put away while the setup is up: it is not one of its screens -->
<Card id="ag-setup-card" hidden={walkthrough.isOpen}>
  <SectionHeading>{texts.title}</SectionHeading>
  <div class="why">{texts.runAgainWhy}</div>
  <!-- inline: the small size has to win over the shared button's own -->
  <Button
    class="ghost small"
    style="margin: 0; font-size: 13.5px"
    onclick={() => walkthrough.start()}>{texts.runAgain}</Button
  >
</Card>

<style>
  .why {
    font-size: 13px;
    opacity: 0.75;
    margin: 0 0 8px;
  }
</style>
