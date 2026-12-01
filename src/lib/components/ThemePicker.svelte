<script>
  import { theme } from "#lib/state/theme.svelte.js";
  import BackHandler from "./theme/BackHandler.svelte";
  import SegmentedControl from "./ui/SegmentedControl.svelte";
  import SettingRow from "./ui/SettingRow.svelte";

  const THEME_OPTIONS = [
    { value: "dark", label: "Dark" },
    { value: "light", label: "Light" },
    { value: "amoled", label: "AMOLED" },
  ];
</script>

<!-- the page-wide Back / Esc handling; it draws nothing -->
<BackHandler />

<SettingRow
  id="ag-theme"
  title="Theme"
  hint="AMOLED is pure black: on a phone screen those pixels switch off."
>
  <SegmentedControl
    variant="theme"
    dataAttribute="data-t"
    label="Theme"
    options={THEME_OPTIONS}
    value={theme.current}
    onselect={(name) => theme.set(name)}
  />
</SettingRow>
