# @agoldenhub/tsconfig

Shared TypeScript presets. Every workspace extends one of them, so the strict checks are the same everywhere. No code, no commands.

| Preset                     | What                                                                                                                                                                                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [base.json](base.json)     | Checks only, no target or module: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames`, `isolatedModules`, `verbatimModuleSyntax` (type-only imports need `import type`), `skipLibCheck`. |
| [node.json](node.json)     | `base.json` + Electron main / Node: `ES2024`, `module`/`moduleResolution: nodenext` (relative imports end in `.js`), `types: ["node"]`, no source maps, comments removed.                                                                                                                                          |

## Who extends what

| tsconfig                                                                                                      | Extends                                | Adds                                                                         |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------- |
| [apps/desktop/tsconfig.json](../../apps/desktop/tsconfig.json)                                                 | `node.json`                            | `src/` → `out/`                                                              |
| [apps/desktop/tsconfig.cjs.json](../../apps/desktop/tsconfig.cjs.json)                                         | `node.json`                            | JSDoc type check of `preload.cjs`, `ag-afterpack.cjs`, `helper/build.cjs`, `scripts/*.mjs` |
| [apps/ui/tsconfig.json](../../apps/ui/tsconfig.json)                                                           | SvelteKit's `$app/tsconfig` + `base.json` | `src`, `tests`                                                            |
| [packages/shared/tsconfig.json](../shared/tsconfig.json)                                                       | `base.json`                            | `ES2023`, `nodenext`, `types: []` (no DOM, no Node), `src/` → `dist/` with declarations |
| [packages/svelte-components/tsconfig.json](../svelte-components/tsconfig.json)                                 | `base.json`                            | `ES2023` + DOM, `bundler` resolution, no emit                                |
| [tsconfig.json](../../tsconfig.json) (root)                                                                    | `node.json`                            | checks the root `*.mjs` and `apps/ui/vite.config.mjs`                       |

Workspaces whose tests are outside their build `rootDir` have a `tests/tsconfig.json` that extends the workspace's own `tsconfig.json` with `noEmit` and `rootDir: ".."`; their `typecheck` script runs it too.

Change a preset only for a rule every workspace should follow; a workspace-specific option goes in that workspace's `tsconfig.json`.
