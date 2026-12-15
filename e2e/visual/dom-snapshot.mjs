/**
 * Server-rendered markup snapshot, for refactors that must not change a page at all.
 * Screenshots miss what is not painted (closed <details>, alt text, hrefs, ids);
 * this compares the whole <body> of the SSR HTML instead.
 *
 *   node e2e/visual/dom-snapshot.mjs <label> <baseUrl> <path,path,...>
 *   node e2e/visual/dom-snapshot.mjs --diff <labelA> <labelB>
 *
 * Output: e2e/.out/dom-<label>/<page>.html  (git-ignored).
 * JavaScript is disabled, so no tracking runs and nothing is written anywhere.
 * Image-optimizer URLs and React's build-specific bits are normalised away.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const OUT = path.join(process.cwd(), "e2e", ".out");
const slug = (p) => (p === "/" ? "home" : p.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "_"));
const argv = process.argv.slice(2);

if (argv[0] === "--diff") diff(argv[1], argv[2]);
else await snapshot(argv[0], argv[1], argv[2]);

async function snapshot(label, base, list) {
  if (!label || !base || !list) {
    console.error("usage: dom-snapshot.mjs <label> <baseUrl> <path,path,...>");
    process.exit(1);
  }
  const dir = path.join(OUT, `dom-${label}`);
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({ javaScriptEnabled: false });
  // Markup only: fetch the document, skip every sub-resource.
  await context.route("**/*", (r) =>
    r.request().resourceType() === "document" && r.request().method() === "GET" ? r.continue() : r.abort(),
  );
  for (const p of list.split(",")) {
    const page = await context.newPage();
    const res = await page.goto(base.replace(/\/$/, "") + p, { waitUntil: "domcontentloaded", timeout: 60_000 });
    if (!res || res.status() >= 400) throw new Error(`${p}: HTTP ${res?.status()}`);
    const html = await page.evaluate(() => {
      const body = document.body.cloneNode(true);
      body.querySelectorAll("script, style, link, template, next-route-announcer").forEach((n) => n.remove());
      // React separates adjacent text children with comments; "a" + " " and "a " must compare equal.
      const comments = [];
      const walker = document.createTreeWalker(body, NodeFilter.SHOW_COMMENT);
      while (walker.nextNode()) comments.push(walker.currentNode);
      comments.forEach((n) => n.remove());
      body.normalize();
      const lines = [];
      const visit = (node, depth) => {
        if (node.nodeType === Node.TEXT_NODE) {
          if (node.textContent.trim()) lines.push("  ".repeat(depth) + JSON.stringify(node.textContent));
          return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const attrs = [...node.attributes]
          .map((a) => `${a.name}="${a.value}"`)
          .sort()
          .join(" ");
        lines.push(`${"  ".repeat(depth)}<${node.tagName.toLowerCase()}${attrs ? " " + attrs : ""}>`);
        node.childNodes.forEach((c) => visit(c, depth + 1));
      };
      visit(body, 0);
      return lines.join("\n");
    });
    fs.writeFileSync(path.join(dir, `${slug(p)}.html`), html + "\n");
    await page.close();
  }
  await browser.close();
  console.log(`saved ${list.split(",").length} snapshots into e2e/.out/dom-${label}`);
}

function diff(a, b) {
  const dirA = path.join(OUT, `dom-${a}`);
  const dirB = path.join(OUT, `dom-${b}`);
  let failed = 0;
  let total = 0;
  for (const file of fs.readdirSync(dirB).sort()) {
    total++;
    const read = (dir) => {
      try {
        // The order of names inside class="" has no effect on rendering, so compare them sorted.
        return fs
          .readFileSync(path.join(dir, file), "utf8")
          .replace(/class="([^"]*)"/g, (_, names) => `class="${names.split(/\s+/).filter(Boolean).sort().join(" ")}"`)
          .split("\n");
      } catch {
        return null;
      }
    };
    const x = read(dirA);
    const y = read(dirB);
    if (!x) {
      console.log(`${file}: no baseline`);
      failed++;
      continue;
    }
    if (x.join("\n") === y.join("\n")) continue;
    failed++;
    let start = 0;
    while (start < x.length && x[start] === y[start]) start++;
    let end = 0;
    while (end < x.length - start && x[x.length - 1 - end] === y[y.length - 1 - end]) end++;
    console.log(`${file}: differs from line ${start + 1} (${x.length} vs ${y.length} lines)`);
    for (const l of x.slice(start, Math.min(x.length - end, start + 6))) console.log(`  - ${l.trim().slice(0, 200)}`);
    for (const l of y.slice(start, Math.min(y.length - end, start + 6))) console.log(`  + ${l.trim().slice(0, 200)}`);
  }
  console.log(`${total - failed}/${total} pages have identical markup`);
  process.exit(failed ? 1 : 0);
}
