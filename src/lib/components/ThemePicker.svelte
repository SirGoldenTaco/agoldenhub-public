<script>
  import { theme } from "#lib/state/theme.svelte.js";
  import SegmentedControl from "./ui/SegmentedControl.svelte";
  import SettingRow from "./ui/SettingRow.svelte";

  const THEME_OPTIONS = [
    { value: "dark", label: "Dark" },
    { value: "light", label: "Light" },
    { value: "amoled", label: "AMOLED" },
  ];
</script>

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
