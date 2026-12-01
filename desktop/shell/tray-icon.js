import { nativeImage } from 'electron';
import { ICON } from '../core/paths.js';

/** the app's icon at tray size */
export const trayIcon = () => nativeImage.createFromPath(ICON).resize({ width: 16, height: 16 });
