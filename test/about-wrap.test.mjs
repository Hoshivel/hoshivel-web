import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const aboutPage = readFileSync(
  new URL("../src/components/pages/AboutPage.astro", import.meta.url),
  "utf8",
);

function styleBlock(source) {
  const match = source.match(/<style[^>]*>([\s\S]*?)<\/style>/);
  assert.ok(match, "expected a <style> block in AboutPage.astro");
  return match[1].replace(/\/\*[\s\S]*?\*\//g, "");
}

function ruleBodies(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(?:^|[\\s{},;])${escaped}\\s*\\{([^}]*)\\}`, "g");
  const bodies = [...css.matchAll(pattern)].map((match) => match[1]);
  assert.ok(bodies.length > 0, `expected CSS rule for ${selector}`);
  return bodies;
}

const css = styleBlock(aboutPage);

test("about page body copy opts into progressive-enhancement text-wrap: pretty", () => {
  for (const selector of [
    ".hv-about-who__body",
    ".hv-about-now__body",
    ".hv-about-values__block",
  ]) {
    const bodies = ruleBodies(css, selector);
    assert.match(
      bodies.join("\n"),
      /(?:^|[;\s])text-wrap\s*:\s*pretty\s*(?:;|$)/,
      `${selector} must declare text-wrap: pretty to avoid single-character trailing lines`,
    );
    for (const body of bodies) {
      assert.doesNotMatch(
        body,
        /(?:^|[;\s])text-wrap\s*:\s*(?!pretty\s*(?:;|$))\S/,
        `${selector} must not override text-wrap away from pretty`,
      );
    }
  }
});

test("about page emphasis block cascades text-wrap: pretty without redundant override", () => {
  for (const body of ruleBodies(css, ".hv-about-values__block.is-emphasis")) {
    assert.doesNotMatch(
      body,
      /(?:^|[;\s])text-wrap\s*:/,
      ".hv-about-values__block.is-emphasis should cascade text-wrap from .hv-about-values__block",
    );
  }
});
