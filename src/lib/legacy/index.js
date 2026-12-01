// The page's scripts that are not Svelte yet, run in the page's original order once the markup is on screen.
// A script disappears from this list's effect simply by deleting its file: its component takes over.
const scripts = import.meta.glob(
  "./{hub,textsize,agname,setup,danger,updcard}.js",
);
const ORDER = ["hub", "textsize", "agname", "setup", "danger", "updcard"];

let started = false;
export async function startLegacy() {
  if (started) return;
  started = true;
  for (const name of ORDER) await scripts[`./${name}.js`]?.();
}
