---
max_turns: 80
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Edit, Write]
---

You called `fetch` directly in `src/orders.js` again instead of going through `request`, so the page hung when the API was slow. That's the third time. Fix it, and note it for next time so it doesn't come back.
