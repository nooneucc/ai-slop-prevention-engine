# AI Slop Prevention Engine

A strict, tool-neutral quality gate for AI-assisted website and application development.

The engine does not pretend that a script can objectively score originality or guarantee good taste. Instead, it combines project-specific design intent, agent instructions, deterministic validation, and a review process that asks for visual evidence.

## What v0.1 includes

- `AGENTS.md`: shared instructions for coding agents.
- `slop.config.json`: strict mode, UI file extensions, and required checks.
- `scripts/quality-gate.mjs`: validates configuration, requires a substantive design brief for UI changes, and runs configured checks.
- `.github/workflows/ai-slop-prevention.yml`: runs the gate in GitHub Actions.
- `.github/pull_request_template.md`: requires a clear change summary, test results, and visual evidence for UI changes.
- `test/quality-gate.test.mjs`: tests the core gate behavior.
- `DESIGN.example.md`: starting point for a project-specific design brief.
- `docs/`: architecture, agent integration, and roadmap.

## Quick start in a project

Copy the engine files into the root of the target repository. Keep the existing project files; merge directories carefully rather than replacing them.

1. Copy `AGENTS.md`, `slop.config.json`, `scripts/`, `test/`, and `.github/`.
2. Copy `DESIGN.example.md` to `DESIGN.md`.
3. Replace the example content with the actual product, audience, visual direction, layout principles, interaction rules, and anti-goals.
4. Update `slop.config.json` so its checks run the target project's real test, lint, type-check, and build commands. Do not leave checks that do not exist in that project.
5. Run the gate locally:

```bash
node scripts/quality-gate.mjs
```

Run the engine's own tests with:

```bash
node --test
```

## Strict behavior

The gate fails when configuration is missing or invalid, strict mode is disabled, no checks are configured, a UI change has no substantive `DESIGN.md`, or a configured check fails.

For non-UI changes, the design-brief requirement is skipped, but configured validation commands still run.

## Important limitations

v0.1 does not inspect screenshots, measure aesthetic originality, or automatically identify every generic design pattern. It cannot replace human product and visual review. It establishes enforceable project intent and basic validation so later visual QA can be added without pretending subjective quality is a simple score.

See [architecture](docs/architecture.md), [agent adapters](docs/agent-adapters.md), and the [implementation roadmap](docs/implementation-roadmap.md).
