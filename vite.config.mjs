// SvelteKit builds the page that both apps load from disk: Electron (desktop/main.js, loadFile) and the Android
// WebView (file:///android_asset/index.html). So: no server, hash routing, and everything inlined into one index.html.
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({ pages: "ui-build", assets: "ui-build" }),
      router: { type: "hash" },
      output: { bundleStrategy: "inline" },
    }),
  ],
});
