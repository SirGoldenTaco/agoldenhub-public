// aGoldenHub for Windows and Linux: every aGolden app in one window, the version installed on this computer, the newest
// version on GitHub, one-click install / update, and a notification when something has an update.
// The screen is ui-build/index.html (built by SvelteKit from src/, shared with the Android app); this is its desktop side.
import './boot/clean-env.js'; // first: it has to run before anything reads the environment
import { start } from './index.js';

start();
