import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isUiFile, validateDesignBrief, evaluateUiBrief } from "../scripts/quality-gate.mjs";

test("recognizes common UI source extensions", () => {
  const extensions = [".tsx", ".css", ".vue"];
  assert.equal(isUiFile("src/page.tsx", extensions), true);
  assert.equal(isUiFile("src/theme.css", extensions), true);
  assert.equal(isUiFile("src/api.ts", extensions), false);
});

test("rejects missing or very short design briefs", () => {
  assert.match(validateDesignBrief(""), /at least 200/);
  assert.match(validateDesignBrief("A".repeat(50)), /at least 200/);
});

test("rejects unfilled design brief placeholders", () => {
  const brief = "A".repeat(220) + " TODO: define the visual direction";
  assert.match(validateDesignBrief(brief), /placeholder/);
});

test("accepts a substantive project-specific design brief", () => {
  const brief = [
    "Product: a scheduling tool for independent music venues.",
    "Audience: venue operators managing events and staff.",
    "Visual direction: editorial, high-contrast, information-dense, with restrained motion.",
    "Avoid: generic SaaS hero sections, decorative metrics, and card grids used as page structure.",
    "Interaction: keyboard accessible controls and explicit loading, empty, and error states."
  ].join("\n");
  assert.equal(validateDesignBrief(brief), null);
});

test("strict gate rejects UI changes when DESIGN.md is missing", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "slop-gate-"));
  const previousExitCode = process.exitCode;
  process.exitCode = 0;
  const originalError = console.error;
  console.error = () => {};
  try {
    evaluateUiBrief(["src/page.tsx"], {
      uiExtensions: [".tsx"],
      designBrief: "DESIGN.md"
    }, temp);
    assert.equal(process.exitCode, 1);
  } finally {
    console.error = originalError;
    process.exitCode = previousExitCode;
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test("strict gate accepts UI changes when DESIGN.md is substantive", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "slop-gate-"));
  const previousExitCode = process.exitCode;
  process.exitCode = 0;
  const brief = [
    "Product: a scheduling tool for independent music venues.",
    "Audience: venue operators managing events and staff.",
    "Visual direction: editorial, high-contrast, information-dense, with restrained motion.",
    "Avoid: generic SaaS hero sections, decorative metrics, and card grids used as page structure.",
    "Interaction: keyboard accessible controls and explicit loading, empty, and error states."
  ].join("\\n");
  fs.writeFileSync(path.join(temp, "DESIGN.md"), brief);
  try {
    evaluateUiBrief(["src/page.tsx"], {
      uiExtensions: [".tsx"],
      designBrief: "DESIGN.md"
    }, temp);
    assert.equal(process.exitCode, 0);
  } finally {
    process.exitCode = previousExitCode;
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
