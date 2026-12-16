#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const configPath = path.join(repoRoot, "slop.config.json");

function fail(code, message) {
  console.error(`FAIL [${code}] ${message}`);
  process.exitCode = 1;
}

function readConfig() {
  if (!fs.existsSync(configPath)) {
    fail("CONFIG_MISSING", "slop.config.json is required.");
    return null;
  }
  try {
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
    if (config.mode !== "strict") {
      fail("MODE_NOT_STRICT", 'This release requires mode="strict".');
      return null;
    }
    if (!Array.isArray(config.checks) || config.checks.length === 0) {
      fail("NO_CHECKS", "Configure at least one real validation command in slop.config.json.");
      return null;
    }
    return config;
  } catch (error) {
    fail("CONFIG_INVALID", `Cannot parse slop.config.json: ${error.message}`);
    return null;
  }
}

export function isUiFile(file, extensions) {
  return extensions.includes(path.extname(file).toLowerCase());
}

export function validateDesignBrief(content) {
  if (typeof content !== "string" || content.trim().length < 200) {
    return "DESIGN.md must contain at least 200 non-whitespace characters of project-specific direction.";
  }
  const placeholders = [
    "todo: define",
    "write your design",
    "replace this template",
    "[describe your"
  ];
  const lower = content.toLowerCase();
  if (placeholders.some((item) => lower.includes(item))) {
    return "DESIGN.md still contains an unfilled template placeholder.";
  }
  return null;
}

function changedFiles() {
  const base = process.env.SLOP_BASE_REF;
  if (!base) {
    // Local runs validate the current working tree and staged changes.
    const result = spawnSync("git", ["diff", "--name-only", "HEAD"], {
      cwd: repoRoot, encoding: "utf8"
    });
    if (result.status !== 0) return [];
    return result.stdout.split(/\r?\n/).filter(Boolean);
  }
  const result = spawnSync("git", ["diff", "--name-only", `${base}...HEAD`], {
    cwd: repoRoot, encoding: "utf8"
  });
  if (result.status !== 0) {
    fail("DIFF_FAILED", `Could not compare against ${base}: ${result.stderr || result.stdout}`);
    return [];
  }
  return result.stdout.split(/\r?\n/).filter(Boolean);
}

function runChecks(checks) {
  for (const check of checks) {
    if (!check || typeof check.name !== "string" || typeof check.command !== "string" || !check.command.trim()) {
      fail("CHECK_INVALID", "Every check needs a non-empty name and command.");
      continue;
    }
    console.log(`RUN  ${check.name}: ${check.command}`);
    const result = spawnSync(check.command, {
      cwd: repoRoot,
      shell: true,
      stdio: "inherit",
      env: process.env
    });
    if (result.error) {
      fail("CHECK_START_FAILED", `${check.name}: ${result.error.message}`);
    } else if (result.status !== 0) {
      fail("CHECK_FAILED", `${check.name} exited with status ${result.status ?? "unknown"}.`);
    } else {
      console.log(`PASS ${check.name}`);
    }
  }
}

export function evaluateUiBrief(files, config, root = repoRoot) {
  const extensions = config.uiExtensions ?? [];
  const hasUiChanges = files.some((file) => isUiFile(file, extensions));
  if (!hasUiChanges) {
    console.log("INFO No UI files detected; design-brief check not applicable.");
    return;
  }
  const briefPath = path.join(root, config.designBrief || "DESIGN.md");
  if (!fs.existsSync(briefPath)) {
    fail("DESIGN_BRIEF_MISSING", `${config.designBrief || "DESIGN.md"} is required when UI files change.`);
    return;
  }
  const issue = validateDesignBrief(fs.readFileSync(briefPath, "utf8"));
  if (issue) fail("DESIGN_BRIEF_INCOMPLETE", issue);
  else console.log(`PASS Design brief: ${config.designBrief || "DESIGN.md"}`);
}

function main() {
  console.log("AI SLOP PREVENTION — STRICT QUALITY GATE");
  const config = readConfig();
  if (!config) return;

  const files = changedFiles();
  console.log(`INFO Changed files detected: ${files.length}`);
  evaluateUiBrief(files, config);
  runChecks(config.checks);

  if (process.exitCode) {
    console.error("\nGATE RESULT: FAIL");
  } else {
    console.log("\nGATE RESULT: PASS");
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
