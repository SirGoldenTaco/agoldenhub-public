// SvelteKit builds the page that both apps load from disk: Electron (packages/desktop copies it in, loadFile) and the
// Android WebView (file:///android_asset/index.html). So: no server, hash routing, and everything inlined into one
// index.html. Output: build/ (the page plus everything in static/). Packaging is the desktop app's job, not this one's.
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ pages: 'build', assets: 'build' }),
			router: { type: 'hash' },
			output: { bundleStrategy: 'inline' }
		})
	],
	// the one-file page has no place for separate assets: every imported image (src/lib/assets) becomes a data: URI in it
	build: { assetsInlineLimit: Number.MAX_SAFE_INTEGER }
});
