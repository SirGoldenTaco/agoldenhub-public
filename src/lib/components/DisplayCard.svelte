<script>
  import { hub } from "#lib/state/index.js";
  import { VIEWS } from "#lib/components/hub/index.js";
  import { Card, SectionHeading, SegmentedControl, SettingRow } from "#lib/components/ui/index.js";
  import TextSize from "./TextSize.svelte";
  import ThemePicker from "./ThemePicker.svelte";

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
