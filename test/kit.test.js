import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const ROOT = process.cwd();
const read = (p) => readFileSync(`${ROOT}/${p}`, "utf8");

const REQUIRED_FILES = [
  "idea.md",
  "README.md",
  "LICENSE",
  "STATUS.md",
  "move-out-checklist.html",
  "cleaning-list.html",
  "damage-photo-guide.html",
  "notice-to-vacate.html",
  "docs/move-out-checklist.md",
  "docs/cleaning-list.md",
  "docs/damage-photo-guide.md",
  "docs/notice-to-vacate.md",
];

const HTML_FILES = [
  "move-out-checklist.html",
  "cleaning-list.html",
  "damage-photo-guide.html",
  "notice-to-vacate.html",
];

const MD_FILES = [
  "docs/move-out-checklist.md",
  "docs/cleaning-list.md",
  "docs/damage-photo-guide.md",
  "docs/notice-to-vacate.md",
];

test("all required files exist", () => {
  for (const file of REQUIRED_FILES) {
    assert.ok(existsSync(`${ROOT}/${file}`), `missing file: ${file}`);
  }
});

test("LICENSE has exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE missing exact copyright line"
  );
  assert.ok(license.includes("MIT License"), "LICENSE missing MIT header");
});

test("README has a Usage section", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README missing Usage section");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README missing Asdale Dynamics credit");
});

test("no TODO or placeholder stubs in source files", () => {
  const scanned = REQUIRED_FILES.filter((f) => f !== "STATUS.md");
  for (const file of scanned) {
    const content = read(file);
    assert.ok(!/\bTODO\b|lorem ipsum|placeholder(?!\s*=)/gi.test(content), `${file} contains stub/placeholder text`);
  }
});

test("every HTML page credits Asdale Dynamics and carries the not-legal-advice notice", () => {
  for (const file of HTML_FILES) {
    const html = read(file);
    assert.ok(html.includes("Asdale Dynamics, LLC"), `${file} missing credit`);
    assert.ok(/not legal advice/i.test(html), `${file} missing disclaimer`);
    assert.ok(/<html[^>]*>/i.test(html) && /<\/html>/i.test(html), `${file} not a complete HTML page`);
    assert.ok(/<input[^>]+type=["']checkbox["']/i.test(html), `${file} is not fillable`);
  }
});

test("every Markdown doc credits Asdale Dynamics and carries the not-legal-advice notice", () => {
  for (const file of MD_FILES) {
    const md = read(file);
    assert.ok(md.includes("Asdale Dynamics, LLC"), `${file} missing credit`);
    assert.ok(/not legal advice/i.test(md), `${file} missing disclaimer`);
  }
});

test("HTML files link only to existing local documents", () => {
  for (const file of HTML_FILES) {
    const html = read(file);
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const link of links) {
      if (link.startsWith("http") || link.startsWith("#")) continue;
      assert.ok(existsSync(`${ROOT}/${link}`), `${file} links to missing file: ${link}`);
    }
  }
});

test("kit contains four documents with substantive content", () => {
  let totalWords = 0;
  for (const file of [...HTML_FILES, ...MD_FILES]) {
    const text = read(file).replace(/<[^>]+>/g, " ");
    totalWords += text.split(/\s+/).filter(Boolean).length;
  }
  assert.ok(totalWords > 3000, `kit docs total only ${totalWords} words, expected 3000+`);
  assert.ok(HTML_FILES.length === 4 && MD_FILES.length === 4, "expected 4 HTML + 4 Markdown documents");
});
