# AI-assisted development contract

These rules apply to every AI coding agent working in this repository.

## Before changing code

1. Read this file, `slop.config.json`, and the project documentation relevant to the task.
2. Identify the user problem and the acceptance criteria. Do not invent product requirements.
3. For user-facing UI work, read `DESIGN.md` before implementation. If it is missing or insufficient, stop and report what is missing rather than inventing a visual direction.
4. Inspect existing components, tokens, patterns, and tests before creating alternatives.
5. State the intended files and risks for non-trivial changes before editing.

## Design quality

- Design for the actual product, audience, content, and task—not for a generic portfolio screenshot.
- Do not use a familiar pattern merely because it is common in AI-generated interfaces. Use it only when it serves a clear user need.
- Avoid decorative complexity, arbitrary gradients, meaningless metrics, fake logos, fake testimonials, placeholder copy, and ornamental UI without a purpose.
- Do not force every page into the same hero + feature cards + logo strip + testimonials structure.
- Use the project's established design tokens and components. Extend them deliberately; do not create near-duplicate components or one-off values without justification.
- Every visible control must perform its stated action. Do not ship fake search, export, save, filter, navigation, or submit controls.
- Cover loading, empty, error, success, disabled, and focus states where relevant.
- Validate responsive behavior at narrow, medium, and wide viewports. Do not merely shrink a desktop layout.

## Engineering quality

- Read before replacing. Preserve working behavior unless the task explicitly changes it.
- Prefer the smallest complete change over broad rewrites.
- Do not add dependencies without explaining the need and maintenance cost.
- Do not suppress type, lint, test, or accessibility errors to obtain a green build.
- Do not leave dead code, temporary debug output, unexplained TODOs, or duplicated logic.
- Add or update tests for changed behavior. Test the failure path, not only the happy path.
- Never claim a command passed unless it was actually run and its result observed.

## Required completion report

At the end of the task, report:

1. What changed and why.
2. Files changed.
3. Commands actually run and their results.
4. Visual review performed (viewports, states, and evidence), or explicitly state that it was not performed.
5. Known limitations and follow-up work.
6. Gate result: PASS or FAIL.

A task is not complete merely because code was generated or a page renders.
