/**
 * Lint "ratchet": `npm run lint` fails today because of pre-existing problems
 * (mostly `no-explicit-any`). Fixing all of them at once is out of scope, so this
 * check makes sure the count can only go DOWN, never up.
 *
 *   npm run lint:ratchet                   run ESLint, compare per-rule counts with scripts/lint-baseline.json
 *   npm run lint:ratchet -- --update       rewrite the baseline (only after the numbers went down)
 *   npm run lint:ratchet -- --from f.json  reuse an existing `eslint -f json` output instead of running ESLint
 *
 * Exit code 1 if any rule has more problems than the baseline.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const baselinePath = path.join(here, "lint-baseline.json");
const argv = process.argv.slice(2);
const fromIdx = argv.indexOf("--from");

function readReport() {
  if (fromIdx !== -1) return JSON.parse(fs.readFileSync(argv[fromIdx + 1], "utf8"));
  const out = path.join(process.env.TEMP ?? ".", `eslint-ratchet-${process.pid}.json`);
  const run = spawnSync("npx", ["eslint", "src", "-f", "json", "-o", out], {
    stdio: ["ignore", "inherit", "inherit"],
    shell: true,
  });
  if (!fs.existsSync(out)) {
    console.error("ESLint did not produce a report (exit code " + run.status + ").");
    process.exit(2);
  }
  const report = JSON.parse(fs.readFileSync(out, "utf8"));
  fs.rmSync(out, { force: true });
  return report;
}

function count(report) {
  const counts = {};
  for (const file of report) {
    for (const m of file.messages) {
      const key = `${m.severity === 2 ? "error" : "warning"}:${m.ruleId ?? "parse"}`;
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return Object.fromEntries(Object.entries(counts).sort());
}

const current = count(readReport());
const total = (o) => Object.values(o).reduce((a, b) => a + b, 0);

if (argv.includes("--update")) {
  fs.writeFileSync(baselinePath, JSON.stringify(current, null, 2) + "\n");
  console.log(`baseline updated: ${total(current)} problems`);
  process.exit(0);
}

const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
const worse = [];
const better = [];
for (const key of new Set([...Object.keys(baseline), ...Object.keys(current)])) {
  const was = baseline[key] ?? 0;
  const now = current[key] ?? 0;
  if (now > was) worse.push(`${key}: ${was} -> ${now}`);
  if (now < was) better.push(`${key}: ${was} -> ${now}`);
}

console.log(`lint problems: baseline ${total(baseline)}, now ${total(current)}`);
if (better.length) {
  console.log("improved (run with --update to lock it in):");
  for (const b of better) console.log("  " + b);
}
if (worse.length) {
  console.error("WORSE than baseline:");
  for (const w of worse) console.error("  " + w);
  process.exit(1);
}
console.log("ok: no rule got worse");
