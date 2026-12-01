// aGoldenHub for Windows and Linux: every aGolden app in one window, the version installed on this computer, the newest
// version on GitHub, one-click install / update, and a notification when something has an update.
// The screen is ui-build/index.html (built by SvelteKit from src/, shared with the Android app); this is its desktop side.
import { clean } from './platform/index.js';
import { start } from './index.js';

// platform/self.js read this app's own portable/AppImage settings when it loaded; this removes them from the environment
// so nothing the app starts (apps it opens, tools, games) takes this app's file for its own.
clean();
start();
