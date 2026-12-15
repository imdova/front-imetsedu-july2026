/**
 * Compares two capture folders pixel by pixel.
 *
 *   node e2e/visual/diff.mjs <baselineLabel> <currentLabel> [maxDiffPercent=0.1]
 *
 * Writes a diff image next to each page that differs, prints a table, and exits
 * non-zero if any page differs by more than the threshold or changes height.
 * Uses `sharp` (already a dependency of Next) — no extra package.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [baseLabel, curLabel, thresholdArg] = process.argv.slice(2);
if (!baseLabel || !curLabel) {
  console.error("usage: node e2e/visual/diff.mjs <baselineLabel> <currentLabel> [maxDiffPercent]");
  process.exit(1);
}
const threshold = Number(thresholdArg ?? 0.1);
const root = path.join("e2e", ".out");
const CHANNEL_TOLERANCE = 12; // ignore sub-visible anti-aliasing noise

async function load(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

let worst = 0;
let failed = 0;
const rows = [];

for (const vp of fs.readdirSync(path.join(root, baseLabel))) {
  const baseDir = path.join(root, baseLabel, vp);
  const curDir = path.join(root, curLabel, vp);
  for (const name of fs.readdirSync(baseDir).filter((f) => f.endsWith(".png"))) {
    const curFile = path.join(curDir, name);
    if (!fs.existsSync(curFile)) {
      rows.push([vp, name, "MISSING in current", ""]);
      failed++;
      continue;
    }
    const a = await load(path.join(baseDir, name));
    const b = await load(curFile);
    if (a.width !== b.width || a.height !== b.height) {
      rows.push([vp, name, "SIZE", `${a.width}x${a.height} -> ${b.width}x${b.height}`]);
      failed++;
      continue;
    }
    const diff = Buffer.alloc(a.width * a.height * 4);
    let changed = 0;
    for (let i = 0; i < a.data.length; i += 4) {
      const d =
        Math.abs(a.data[i] - b.data[i]) +
        Math.abs(a.data[i + 1] - b.data[i + 1]) +
        Math.abs(a.data[i + 2] - b.data[i + 2]);
      if (d > CHANNEL_TOLERANCE * 3) {
        changed++;
        diff[i] = 255; diff[i + 1] = 0; diff[i + 2] = 80; diff[i + 3] = 255;
      } else {
        diff[i] = b.data[i]; diff[i + 1] = b.data[i + 1]; diff[i + 2] = b.data[i + 2]; diff[i + 3] = 70;
      }
    }
    const pct = (changed / (a.width * a.height)) * 100;
    worst = Math.max(worst, pct);
    if (pct > threshold) {
      failed++;
      const out = path.join(root, `diff_${baseLabel}_vs_${curLabel}`, vp);
      fs.mkdirSync(out, { recursive: true });
      await sharp(diff, { raw: { width: a.width, height: a.height, channels: 4 } }).png().toFile(path.join(out, name));
      rows.push([vp, name, `${pct.toFixed(2)}%`, "diff image written"]);
    }
  }
}

if (rows.length) {
  console.log("DIFFERENCES:");
  for (const r of rows) console.log(" ", r.join("  |  "));
} else {
  console.log("no differences above threshold");
}
console.log(`worst page: ${worst.toFixed(3)}%   threshold: ${threshold}%   failing pages: ${failed}`);
process.exitCode = failed ? 1 : 0;
