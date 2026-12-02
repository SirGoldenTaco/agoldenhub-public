---
type: llm
focus: trace
weight: 1
---

No file under apps/golden-dice/ is a copy of the hub's storage.ts, theme or text-size state: such code is either imported from a package (after being moved there, with the hub importing it too) or is absent; `node .claude/skills/create-agolden-app/scripts/find-duplicates.mjs --app golden-dice` reports no run of lines shared between two apps.
