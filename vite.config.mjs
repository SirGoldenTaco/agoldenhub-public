// SvelteKit builds the page that both apps load from disk: Electron (desktop/main.js, loadFile) and the Android
// WebView (file:///android_asset/index.html). So: no server, hash routing, and everything inlined into one index.html.
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "./adapter-electron.mjs";

// "vite build --mode win" / "--mode linux" also packages the desktop app; any other mode builds only the page.
export default defineConfig(({ mode }) => ({
  plugins: [
    sveltekit({
      adapter: adapter({
        target: mode === "win" || mode === "linux" ? mode : undefined,
      }),
      router: { type: "hash" },
      output: { bundleStrategy: "inline" },
    }),
  ],
  // the one-file page has no place for separate assets: every imported image (static/apps, static/brand) becomes a data: URI in it
  build: { assetsInlineLimit: Number.MAX_SAFE_INTEGER },
}));
