# Implementation roadmap

## v0.1 — Strict foundation (implemented)
- Shared agent contract.
- Project-specific design brief requirement for UI changes.
- Explicit validation commands; empty check configuration fails.
- GitHub Actions quality gate.
- PR checklist and unit tests.

## v0.2 — Visual evidence
- Browser automation adapter (Playwright).
- Standard viewport capture and artifact upload.
- Console/network error collection.
- Screenshot comparison against approved baselines.
- Explicit review rubric for hierarchy, responsiveness, interaction, accessibility, and product fit.

## v0.3 — Design-system drift control
- Inventory tokens and reusable components.
- Detect unapproved token duplication and near-duplicate components.
- Require rationale for design-system changes.
- Track visual regressions separately from intentional redesigns.

## v0.4 — Agent adapters
- Generate or validate pointers for Codex/AGENTS.md, Claude Code, Cursor, and GitHub Copilot.
- Detect conflicting or duplicated instruction files.
- Add a compatibility test matrix.

## v1.0 — Release hardening
- Versioned configuration schema.
- Stable CLI interface.
- Security review of command execution and workflow permissions.
- Documentation, fixtures, and release automation.

A release is not complete because its checklist exists. Each milestone needs tests, an example repository, and evidence that the gate fails on deliberately introduced regressions.
