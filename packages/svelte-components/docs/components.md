# Components and theme

All components are Svelte 5 (`$props`, snippets) and style themselves with the CSS variables of [theme.css](../src/theme.css). Import them from the package root ([README](../README.md)).

## Components

| Component                                          | Props                                                                                                                                                                                                | Snippets                                  | Notes                                                                                                                                               |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Button](../src/Button.svelte)                     | `variant?: 'plain' \| 'gold' \| 'danger' \| 'stop' \| 'mini'` (default `plain`), `class`, and every `<button>` attribute (`onclick`, `disabled`, `data-*`…)                                          | `children` (required)                     | Always `type="button"`.                                                                                                                             |
| [Card](../src/Card.svelte)                         | `heading?: string`, `highlighted?: boolean` (gold border: an app with an update), `class`, every `<div>` attribute                                                                                   | `children`                                | `heading` renders as the card's section title.                                                                                                      |
| [Modal](../src/Modal.svelte)                       | `title: string`, `onclose: () => void`, `id?: string`                                                                                                                                                | `children` (body), `actions` (button row) | `role="dialog"`, `aria-modal`. ✕, Esc and a click on the backdrop call `onclose`; focus returns to the element that had it. Render it with `{#if}`. |
| [SegmentedControl](../src/SegmentedControl.svelte) | `options: readonly { value: T; label: string }[]`, `value: T`, `onselect: (value: T) => void`, `label: string` (aria), `variant?: 'view' \| 'theme'`, `dataAttribute?` (default `data-value`), `id?` | none                                      | Generic over `T extends string`. One button per option, `aria-pressed` on the chosen one. Controlled: update `value` in `onselect`.                 |
| [SettingRow](../src/SettingRow.svelte)             | `title: string`, `hint?: string`, `id?: string`, `line?: boolean`                                                                                                                                    | `children` (the control, right)           | `line`: bold title with a rule under each row (the app rows of Settings, matching the `.sw` / `.t` rows the desktop host adds).                     |
| [Spinner](../src/Spinner.svelte)                   | none                                                                                                                                                                                                 | none                                      | Small turning ring for "Starting…"; no animation with `prefers-reduced-motion`.                                                                     |
| [Switch](../src/Switch.svelte)                     | `checked?: boolean` (`$bindable`), `label?: string` (aria-label), `small?: boolean`, `id`, and every `<input>` attribute but `checked`                                                               | none                                      | A styled `<input type="checkbox">`: use `bind:checked` or `onchange`.                                                                               |

## Theme variables

[theme.css](../src/theme.css) sets the variables on `:root` (Dark) and changes them under `html[data-agtheme='light']` and `html[data-agtheme='amoled']`. It also sets `box-sizing`, the body font and the page background.

| Variable  | Used for                                   | Dark      | Light     |
| --------- | ------------------------------------------ | --------- | --------- |
| `--bg`    | page background                            | `#121417` | `#f3f4f6` |
| `--card`  | card / modal background                    | `#1b1f25` | `#ffffff` |
| `--card2` | raised surfaces inside a card, buttons     | `#232831` | `#eceef2` |
| `--line`  | borders and rules                          | `#2d333d` | `#d3d8df` |
| `--text`  | body text                                  | `#eceef2` | `#1b1f25` |
| `--muted` | secondary text                             | `#98a1ae` | `#5b6370` |
| `--gold`  | accent: gold buttons, switches, highlights | `#e3b341` | `#8c6400` |
| `--ink`   | text on gold                               | `#1b1503` | `#ffffff` |
| `--ok`    | success                                    | `#56d364` | `#1a7f37` |
| `--bad`   | errors, danger                             | `#ff7b72` | `#c22b2b` |
| `--warn`  | warnings                                   | `#f0b849` | `#8a5a00` |

AMOLED keeps the Dark colours but makes `--bg` pure black and darkens `--card`, `--card2` and `--line`.

Light and AMOLED also define aliases that only some components read, with fallbacks when they are missing: `--fg`, `--dim`, `--gold-ink`, `--surface`, `--panel`, `--panel2`, `--well` (and in Light `--gold2`, `--good`). Dark does not define them, so a component that uses one must give a fallback (`var(--dim, #9aa1ad)`). New components should use the eleven variables in the table.

## Adding a component

1. `src/<Name>.svelte`, generic (see [README](../README.md) for what belongs here), colours only through the variables above.
2. Export it from [src/index.ts](../src/index.ts).
3. A test in `tests/<Name>.test.ts`.
4. A row in the table above.
