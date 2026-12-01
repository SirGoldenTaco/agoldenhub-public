// The page's scripts from before SvelteKit, one module per former <script> block, run in the page's original order
// once the markup (src/lib/components) is on screen. They talk to each other and to the apps (desktop/main.js,
// the Android MainActivity) only through window.* (hubRefresh, hubDone, agBack, agTheme, agTextSize, ...).
// Each one moves into Svelte components over time.
let started = false;
export async function startLegacy() {
  if (started) return;
  started = true;
  await import("./hub.js");
  await import("./textsize.js");
  await import("./agname.js");
  await import("./setup.js");
  await import("./danger.js");
  await import("./updcard.js");
}
