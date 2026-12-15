import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { LOCALES } from "../src/i18n/utils.ts";
import { CONTACT_EMAIL, HELP_HOST, HELP_URL, PRIVACY_EMAIL, SUPPORT_EMAIL } from "../src/lib/site.ts";
import { linkifyPolicyLines, linkifyPolicyText } from "../src/lib/policyLinks.ts";

const policies = JSON.parse(
  readFileSync(new URL("../src/i18n/policies.json", import.meta.url), "utf8"),
);

const KINDS = ["usage", "privacy"];

test("all locales define usage and privacy policies with matching section counts, tables, and no placeholders", () => {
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
      const baselineDoc = policies["zh-Hant"][kind];
      assert.equal(
        doc.intro.split("\n").length,
        baselineDoc.intro.split("\n").length,
        `${locale}.${kind}.intro line count must match zh-Hant`,
      );

      for (const [idx, section] of doc.sections.entries()) {
        const baselineSection = baselineDoc.sections[idx];
        assert.equal(
          section.paragraphs.length,
          baselineSection.paragraphs.length,
          `${locale}.${kind} section ${idx + 1} paragraph count must match zh-Hant`,
        );
        for (const [pIdx, paragraph] of section.paragraphs.entries()) {
          assert.equal(
            paragraph.split("\n").length,
            baselineSection.paragraphs[pIdx].split("\n").length,
            `${locale}.${kind} section ${idx + 1} paragraph ${pIdx + 1} line count must match zh-Hant`,
          );
        }
        if (section.table) {
          assert.ok(section.table.headers.length > 0, `${locale}.${kind} table headers must not be empty`);
          for (const row of section.table.rows) {
            assert.equal(
              row.length,
              section.table.headers.length,
              `${locale}.${kind} table row width must match headers`,
            );
          }
        }
      }

      const allText = [
        doc.title,
        doc.revision,
        doc.summary,
        doc.intro,
        ...doc.sections.flatMap((section) => [
          section.heading,
          ...section.paragraphs,
          ...(section.table ? [section.table.caption ?? "", ...section.table.headers, ...section.table.rows.flat()] : []),
          ...(section.items ?? []),
          ...(section.paragraphsAfter ?? []),
        ]),
      ].join("\n");

      assert.doesNotMatch(allText, /[【】]/, `${locale}.${kind} must not contain draft placeholders`);
      assert.doesNotMatch(
        allText,
        /審閱草案|审阅草案|レビュー用草案|Draft for review/i,
        `${locale}.${kind} must not be marked as draft`,
      );

      if (kind === "usage") {
        assert.ok(allText.includes(SUPPORT_EMAIL), `${locale}.usage must include support email`);
        assert.ok(allText.includes(HELP_HOST), `${locale}.usage must include help center host`);
        assert.ok(!allText.includes(CONTACT_EMAIL), `${locale}.usage must use support/help channels instead of contact@`);
        const ratings = doc.sections[2]?.table;
        assert.ok(ratings, `${locale}.usage section 3 must include content ratings table`);
        assert.equal(ratings.rows.length, 13, `${locale}.usage must list all 13 Partner Center ratings`);
      } else {
        assert.ok(allText.includes(PRIVACY_EMAIL), `${locale}.privacy must include privacy email`);
        assert.ok(allText.includes(SUPPORT_EMAIL), `${locale}.privacy must include support email`);
        assert.ok(allText.includes(HELP_HOST), `${locale}.privacy must include help center host`);
        assert.ok(!allText.includes(CONTACT_EMAIL), `${locale}.privacy must use privacy@/support@ instead of contact@`);
        assert.doesNotMatch(allText, /180\s*(天|日間|days)/i, `${locale}.privacy must not claim legacy 180-day backups`);
        assert.doesNotMatch(
          allText,
          /先清舊份|先清旧份|滾動份數|滚动份数|ローリング世代数|prune-before-backup/i,
          `${locale}.privacy must keep backup wording concise without exposing internal rotation mechanics`,
        );
      }
    }
  }
});

test("linkifyPolicyText turns privacy/support/contact emails and help host into links without matching substrings", () => {
  const sample = `請聯絡 ${PRIVACY_EMAIL}、前往 ${HELP_HOST} 或聯絡 ${SUPPORT_EMAIL}（另見 ${CONTACT_EMAIL}）。`;
  const expected = [
    { text: "請聯絡 " },
    { text: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}`, external: false },
    { text: "、前往 " },
    { text: HELP_HOST, href: HELP_URL, external: true },
    { text: " 或聯絡 " },
    { text: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, external: false },
    { text: "（另見 " },
    { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
    { text: "）。" },
  ];
  assert.deepEqual(linkifyPolicyText(sample), expected);
  // Repeated calls must remain stateless despite the /g flag.
  assert.deepEqual(linkifyPolicyText(sample), expected);

  // English trailing period stays outside the link; ASCII comma between tokens works; CJK adjacent works.
  assert.deepEqual(linkifyPolicyText(`Visit ${HELP_HOST}.`), [
    { text: "Visit " },
    { text: HELP_HOST, href: HELP_URL, external: true },
    { text: "." },
  ]);
  assert.deepEqual(linkifyPolicyText(`${HELP_HOST},${SUPPORT_EMAIL}`), [
    { text: HELP_HOST, href: HELP_URL, external: true },
    { text: "," },
    { text: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, external: false },
  ]);
  assert.deepEqual(linkifyPolicyText(`請至${HELP_HOST}。`), [
    { text: "請至" },
    { text: HELP_HOST, href: HELP_URL, external: true },
    { text: "。" },
  ]);

  // Extended domains, other emails, full URLs, query parameters, and prefixes stay plain text.
  for (const plain of [
    `not-${PRIVACY_EMAIL}`,
    `not-${SUPPORT_EMAIL}`,
    `https://${HELP_HOST}/docs`,
    `${HELP_HOST}.example`,
    `${PRIVACY_EMAIL}.example`,
    `${SUPPORT_EMAIL}.example`,
    `user@${HELP_HOST}`,
    `https://example.org/?next=${HELP_HOST}`,
    `${HELP_HOST}?q=1`,
    `${HELP_HOST}#top`,
  ]) {
    assert.deepEqual(linkifyPolicyText(plain), [{ text: plain }], `must stay plain text: ${plain}`);
  }
});

test("linkifyPolicyLines splits explicit newlines and linkifies each line independently", () => {
  const sample = `說明。\n隱私：${PRIVACY_EMAIL}；\n支援：${HELP_HOST} 或 ${SUPPORT_EMAIL}。`;
  assert.deepEqual(linkifyPolicyLines(sample), [
    [{ text: "說明。" }],
    [
      { text: "隱私：" },
      { text: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}`, external: false },
      { text: "；" },
    ],
    [
      { text: "支援：" },
      { text: HELP_HOST, href: HELP_URL, external: true },
      { text: " 或 " },
      { text: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, external: false },
      { text: "。" },
    ],
  ]);

  assert.deepEqual(linkifyPolicyLines("單行純文字"), [[{ text: "單行純文字" }]]);
  assert.deepEqual(linkifyPolicyLines(`${PRIVACY_EMAIL}\r\n\r\n${HELP_HOST}`), [
    [{ text: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}`, external: false }],
    [],
    [{ text: HELP_HOST, href: HELP_URL, external: true }],
  ]);
});
