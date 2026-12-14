import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { LOCALES } from "../src/i18n/utils.ts";
import { CONTACT_EMAIL } from "../src/lib/site.ts";

const policies = JSON.parse(
  readFileSync(new URL("../src/i18n/policies.json", import.meta.url), "utf8"),
);

const KINDS = ["usage", "privacy"];

test("all locales define usage and privacy policies with matching section counts and no placeholders", () => {
  assert.deepEqual(Object.keys(policies).sort(), [...LOCALES].sort());
  const baselineCounts = Object.fromEntries(
    KINDS.map((kind) => [kind, policies["zh-Hant"][kind].sections.length]),
  );

  for (const locale of LOCALES) {
    for (const kind of KINDS) {
      const doc = policies[locale][kind];
      assert.ok(doc.title.trim(), `${locale}.${kind}.title must not be empty`);
      assert.ok(doc.revision.trim(), `${locale}.${kind}.revision must not be empty`);
      assert.ok(doc.summary.trim(), `${locale}.${kind}.summary must not be empty`);
      assert.ok(doc.intro.trim(), `${locale}.${kind}.intro must not be empty`);
      assert.equal(
        doc.sections.length,
        baselineCounts[kind],
        `${locale}.${kind} section count must match zh-Hant`,
      );

      const allText = [
        doc.title,
        doc.revision,
        doc.summary,
        doc.intro,
        ...doc.sections.flatMap((section) => [
          section.heading,
          ...section.paragraphs,
          ...(section.items ?? []),
          ...(section.paragraphsAfter ?? []),
        ]),
      ].join("\n");

      assert.doesNotMatch(allText, /[【】]/, `${locale}.${kind} must not contain draft placeholders`);
      assert.doesNotMatch(allText, /審閱草案|审阅草案|レビュー用草案|Draft for review/i, `${locale}.${kind} must not be marked as draft`);
      assert.ok(allText.includes(CONTACT_EMAIL), `${locale}.${kind} must include contact email`);
    }
  }
});
