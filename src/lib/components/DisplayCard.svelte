<script>
  import { hub } from "#lib/state/hub.svelte.js";
  import { VIEWS } from "./hub/model.js";
  import TextSize from "./TextSize.svelte";
  import ThemePicker from "./ThemePicker.svelte";
  import Card from "./ui/Card.svelte";
  import SectionHeading from "./ui/SectionHeading.svelte";
  import SegmentedControl from "./ui/SegmentedControl.svelte";
  import SettingRow from "./ui/SettingRow.svelte";

  /** @type {{ heading?: boolean }} the start setup shows its own title instead */
  let { heading = true } = $props();
</script>

<!-- Settings → Display: the view switch, the text size row and, under it, the Theme row -->
<Card id="display" style="margin-top: 10px">
  {#if heading}<SectionHeading>Display</SectionHeading>{/if}
  <SettingRow
    title="Apps list"
    hint="How the apps are shown on the Apps tab (also switched with the buttons next to its search box)."
  >
    <SegmentedControl
      id="viewSw2"
      label="Apps list"
      options={hub.drawn ? VIEWS : []}
      value={hub.view}
      dataAttribute="data-view"
      onselect={(view) => hub.setView(view)}
    />
  </SettingRow>
  <SettingRow
    title="Text size"
    hint="Click the percentage to go back to 100%. On a PC, Ctrl + mouse wheel also changes it."
  >
    <TextSize />
  </SettingRow>
  <ThemePicker />
</Card>
