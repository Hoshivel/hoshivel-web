import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const aboutPage = readFileSync(
  new URL("../src/components/pages/AboutPage.astro", import.meta.url),
  "utf8",
);

function allStyleCss(source) {
  const blocks = [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  assert.ok(blocks.length > 0, "expected at least one <style> block in AboutPage.astro");
  return blocks.join("\n");
}

function stripCssComments(css) {
  let out = "";
  let i = 0;
  let quote = null;
  while (i < css.length) {
    const ch = css[i];
    if (quote) {
      out += ch;
      if (ch === "\\" && i + 1 < css.length) {
        out += css[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      i++;
      continue;
    }
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end < 0) break;
      out += " ";
      i = end + 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function splitTopLevel(input, delimiter) {
  const parts = [];
  let start = 0;
  let quote = null;
  let bracketDepth = 0;
  let parenDepth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      if (ch === "\\" && i + 1 < input.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "[") bracketDepth++;
    else if (ch === "]" && bracketDepth > 0) bracketDepth--;
    else if (ch === "(") parenDepth++;
    else if (ch === ")" && parenDepth > 0) parenDepth--;
    else if (ch === delimiter && bracketDepth === 0 && parenDepth === 0) {
      const seg = input.slice(start, i).trim();
      if (seg) parts.push(seg);
      start = i + 1;
    }
  }
  const tail = input.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function parseRules(rawCss) {
  const css = stripCssComments(rawCss);
  const rules = [];
  let i = 0;
  let preludeStart = 0;
  let quote = null;

  while (i < css.length) {
    const ch = css[i];
    if (quote) {
      if (ch === "\\" && i + 1 < css.length) {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      i++;
      continue;
    }
    if (ch === ";") {
      // Skip statement at-rules such as @charset or @import so they do not swallow the next rule.
      preludeStart = i + 1;
      i++;
      continue;
    }
    if (ch === "{") {
      const prelude = css.slice(preludeStart, i).trim();
      let depth = 1;
      let j = i + 1;
      let innerQuote = null;
      while (j < css.length && depth > 0) {
        const c = css[j];
        if (innerQuote) {
          if (c === "\\" && j + 1 < css.length) {
            j += 2;
            continue;
          }
          if (c === innerQuote) innerQuote = null;
          j++;
          continue;
        }
        if (c === '"' || c === "'") innerQuote = c;
        else if (c === "{") depth++;
        else if (c === "}") depth--;
        j++;
      }
      const body = css.slice(i + 1, j - 1);
      if (prelude.startsWith("@")) {
        rules.push(...parseRules(body));
      } else {
        const selectors = splitTopLevel(prelude, ",").map((s) => s.replace(/\s+/g, " "));
        const declarations = splitTopLevel(body, ";")
          .map((d) => {
            const colon = d.indexOf(":");
            if (colon < 0) return null;
            const prop = d.slice(0, colon).trim().toLowerCase();
            const rawVal = d.slice(colon + 1).trim();
            const important = /!\s*important\s*$/i.test(rawVal);
            const value = rawVal.replace(/!\s*important\s*$/i, "").trim().toLowerCase();
            return { prop, value, important };
          })
          .filter(Boolean);
        rules.push({ selectors, declarations });
      }
      i = j;
      preludeStart = j;
      continue;
    }
    i++;
  }
  return rules;
}

function normalizeSelector(sel) {
  return sel.trim().replace(/\s+/g, " ");
}

function selectorTargets(candidate, target) {
  const c = normalizeSelector(candidate);
  const t = normalizeSelector(target);
  if (c === t) return true;
  // Match compound/descendant selectors targeting the same class chain (e.g. div.hv-about-contact .hv-lead).
  const targetTokens = t.split(" ").filter(Boolean);
  const candTokens = c.split(/\s*[>+~ ]\s*/).filter(Boolean);
  if (targetTokens.length === 1) {
    const cls = targetTokens[0];
    const last = candTokens.at(-1) ?? "";
    const esc = cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`${esc}(?=$|[.:#\\[])`).test(last) && !last.includes(".is-emphasis");
  }
  if (candTokens.length < targetTokens.length) return false;
  const tail = candTokens.slice(candTokens.length - targetTokens.length);
  return targetTokens.every((tok, idx) => {
    const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`${esc}(?=$|[.:#\\[])`).test(tail[idx]);
  });
}

function matchingDeclarations(rules, targetSelector, { exact = false } = {}) {
  const out = [];
  let matched = false;
  for (const rule of rules) {
    const hit = rule.selectors.some((sel) =>
      exact ? normalizeSelector(sel) === normalizeSelector(targetSelector) : selectorTargets(sel, targetSelector),
    );
    if (hit) {
      matched = true;
      out.push(...rule.declarations);
    }
  }
  assert.ok(matched, `expected CSS rule for ${targetSelector}`);
  return out;
}

function wrapDeclarations(declarations) {
  return declarations.filter(
    (d) => d.prop === "text-wrap" || d.prop === "text-wrap-style" || d.prop === "text-wrap-mode",
  );
}

function parseWrapStyle(decl) {
  if (decl.prop === "text-wrap-style") return decl.value;
  if (decl.prop === "text-wrap-mode") return null;
  const tokens = decl.value.split(/\s+/).filter(Boolean);
  const styles = tokens.filter((tok) => ["auto", "balance", "pretty", "stable"].includes(tok));
  return styles.at(-1) ?? null;
}

function assertCleanPrettyWrap(rules, selector) {
  const decls = matchingDeclarations(rules, selector);
  const wraps = wrapDeclarations(decls);
  assert.ok(wraps.length > 0, `${selector} must declare text-wrap or text-wrap-style`);
  let effectiveStyle = null;
  let effectiveImportant = false;
  for (const d of wraps) {
    assert.equal(d.important, false, `${selector} must not rely on !important for ${d.prop}`);
    if (d.prop === "text-wrap-mode") {
      assert.equal(d.value, "wrap", `${selector} must keep text-wrap-mode: wrap (got "${d.value}")`);
      continue;
    }
    const styleVal = parseWrapStyle(d);
    assert.equal(
      styleVal,
      "pretty",
      `${selector} must not override ${d.prop} away from pretty (got "${d.value}")`,
    );
    if (d.important || !effectiveImportant) {
      effectiveStyle = styleVal;
      effectiveImportant = d.important;
    }
  }
  assert.equal(effectiveStyle, "pretty", `${selector} effective wrap style must be pretty`);
}

const css = allStyleCss(aboutPage);
const rules = parseRules(css);

test("about page body copy and contact short line resolve to text-wrap: pretty without overrides", () => {
  for (const selector of [
    ".hv-about-who__body",
    ".hv-about-now__body",
    ".hv-about-values__block",
    ".hv-about-contact .hv-lead",
  ]) {
    assertCleanPrettyWrap(rules, selector);
  }
});

test("about page emphasis block cascades text-wrap: pretty without redundant override", () => {
  const decls = matchingDeclarations(rules, ".hv-about-values__block.is-emphasis", { exact: true });
  const wraps = wrapDeclarations(decls);
  assert.equal(
    wraps.length,
    0,
    ".hv-about-values__block.is-emphasis should cascade text-wrap from .hv-about-values__block",
  );
});

test("CSS parser handles @charset, quoted braces/semicolons/comments, compound selectors, and shorthand order", () => {
  const tricky = `
    @charset "utf-8";
    [data-x="a,b"], .hv-about-contact .hv-lead {
      content: "\\"} /* a;b";
      text-wrap: pretty wrap;
    }
    div.hv-about-contact .hv-lead {
      text-wrap-style: balance !important;
    }
  `;
  const parsed = parseRules(tricky);
  assert.throws(() => assertCleanPrettyWrap(parsed, ".hv-about-contact .hv-lead"));

  const validReordered = `
    @charset "utf-8";
    @supports (text-wrap: pretty) {
      .hv-about-contact .hv-lead { text-wrap: pretty wrap; }
    }
  `;
  assertCleanPrettyWrap(parseRules(validReordered), ".hv-about-contact .hv-lead");
});
