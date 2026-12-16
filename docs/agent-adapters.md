# Agent compatibility

`AGENTS.md` is the canonical, tool-neutral contract. Add small pointer files only where a tool does not read it automatically.

| Agent / tool | Integration |
|---|---|
| Codex and agents supporting AGENTS.md | Read `AGENTS.md` directly |
| Claude Code | Add `CLAUDE.md` containing `@AGENTS.md` if the installed version supports imports; otherwise copy a short pointer |
| Cursor | Add `.cursor/rules/anti-slop.mdc` that instructs the agent to read `AGENTS.md` and `DESIGN.md` |
| GitHub Copilot | Add `.github/copilot-instructions.md` pointing to the canonical contract |
| Other agents | Configure their repository instruction file to load `AGENTS.md` |

Do not maintain divergent copies of the full rules. Keep one canonical policy and use adapter pointers.
