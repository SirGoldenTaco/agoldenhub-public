<script>
  import TextSize from "./TextSize.svelte";
  import ThemePicker from "./ThemePicker.svelte";
</script>

<!-- Settings → Display: the view switch (hub.js), the text size row (textsize.js) and, under it, the Theme row
     (added by the theme script in src/app.html) -->
<div class="card" id="display" style="margin-top: 10px">
  <div class="sec">Display</div>
  <div class="ag-row">
    <div class="ag-t">
      Apps list<small
        >How the apps are shown on the Apps tab (also switched with the buttons
        next to its search box).</small
      >
    </div>
    <div class="vsw" id="viewSw2"></div>
  </div>
  <div class="ag-row">
    <div class="ag-t">
      Text size<small
        >Click the percentage to go back to 100%. On a PC, Ctrl + mouse wheel
        also changes it.</small
      >
    </div>
    <TextSize />
  </div>
  <ThemePicker />
</div>
