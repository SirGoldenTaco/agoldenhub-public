import { defineConfig } from 'vitest/config';

// the desktop logic (desktop/**) is tested alone: no SvelteKit plugin, no Electron
export default defineConfig({ test: { include: ['test/**/*.test.ts'], environment: 'node' } });
