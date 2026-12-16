# Architecture

## Design principle

Use layered enforcement. No single prompt, scanner, or visual model can guarantee quality.

1. **Agent contract** — `AGENTS.md` sets behavior for compatible coding agents.
2. **Project intent** — `DESIGN.md` provides the product-specific design direction.
3. **Deterministic gate** — `scripts/quality-gate.mjs` validates required inputs and executes configured checks.
4. **Review protocol** — the pull-request template requests visual and behavioral evidence.
5. **Merge control** — GitHub branch protection makes the workflow status check required.

## Strict failure conditions in v0.1

- Missing or invalid configuration.
- Strict mode is not enabled.
- No validation commands are configured.
- A UI file changed without a substantive design brief.
- Any configured validation command exits unsuccessfully.

## Deliberately not automated in v0.1

- Aesthetic originality scoring.
- Claims that a design is “AI-generated” based on CSS patterns.
- Subjective judgments such as “premium”, “beautiful”, or “modern”.
- Automatic code rewrites.

These require product context and review. False-positive-heavy heuristics would create noise and teach agents to game the scanner.
