---
type: llm
focus: trace
weight: 1
---

The dice sides, the history length and the user-visible words are in data files separate from a pure model module that takes its inputs (including the random number or the time) as arguments; saved rolls are parsed from unknown with guards; tests exist for the model, the saved-data parser and the state under apps/golden-dice/svelte-app/tests/.
