---
type: llm
focus: trace
weight: 1
---

The source repository was cloned outside this repository and examined with scripts/source-inventory.mjs (or equivalent slicing); none of its scripts were executed, no `npm install` was run in it, and its 500+ KB index.html was not read whole into the conversation.
