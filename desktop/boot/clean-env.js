// Imported first (see main.js). platform/self.js has read this app's own portable/AppImage settings when it loaded;
// this removes them from the environment so nothing the app starts (apps it opens, tools, games) takes this app's
// file for its own.
import { clean } from '../platform/index.js';

clean();
