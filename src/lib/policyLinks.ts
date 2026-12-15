import { CONTACT_EMAIL, HELP_HOST, HELP_URL, PRIVACY_EMAIL, SUPPORT_EMAIL } from "./site.ts";

export interface PolicyTextSegment {
  text: string;
  href?: string;
  external?: boolean;
}

const TARGETS: ReadonlyArray<{ token: string; href: string; external: boolean }> = [
  { token: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}`, external: false },
  { token: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, external: false },
  { token: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { token: HELP_HOST, href: HELP_URL, external: true },
];

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const TOKEN_PATTERN = new RegExp(
  `(?<![A-Za-z0-9._%+@/?&=-])(${TARGETS.map((entry) => escapeRegExp(entry.token)).join("|")})(?!\\.[A-Za-z0-9]|[A-Za-z0-9@/?&#_-])`,
  "g",
);

const TARGET_BY_TOKEN = new Map(TARGETS.map((entry) => [entry.token, entry]));

/**
 * Split plain policy copy into text and link tokens so emails and the help
 * center host render as accessible links without embedding raw HTML in JSON.
 */
export function linkifyPolicyText(text: string): PolicyTextSegment[] {
  const segments: PolicyTextSegment[] = [];
  for (const part of text.split(TOKEN_PATTERN)) {
    if (!part) continue;
    const match = TARGET_BY_TOKEN.get(part);
    if (match) {
      segments.push({ text: part, href: match.href, external: match.external });
    } else {
      segments.push({ text: part });
    }
  }
  return segments;
}

/**
 * Split multi-line policy paragraphs on explicit newlines and linkify each line
 * so templates can insert <br /> tags without raw HTML in JSON copy.
 */
export function linkifyPolicyLines(text: string): PolicyTextSegment[][] {
  return text.split(/\r?\n/).map((line) => linkifyPolicyText(line));
}
