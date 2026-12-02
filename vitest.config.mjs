import { defineConfig } from 'vitest/config';

// Every workspace's tests in one Vitest process (Vitest projects): one run, one report, one watch. Each project is the
// workspace's own vitest.config.ts, named after its package (`--project @agoldenhub/desktop`). Started through turbo
// (`npm run test:projects`, `npm run test:watch`), which builds @agoldenhub/types and @agoldenhub/svelte-components first. Per-workspace, cached runs stay
// `npm run test`. See docs/monorepo.md.
export default defineConfig({
	test: {
		projects: ['apps/*/*/vitest.config.ts', 'packages/*/vitest.config.ts']
	}
});
