export const AI_OUTPUT_MARKERS: readonly string[] = [
  "[ASK THE OWNER]",
  "[NEEDS HUMAN TRANSLATION]",
];

const AI_OUTPUT_MARKER_SET = new Set<string>(AI_OUTPUT_MARKERS);

export type BlankOverrideRule =
  | {
      kind: "occurrence-labels";
      token: string;
      labels: string[];
    }
  | {
      kind: "span-replace";
      pattern: string;
      fieldKey: string;
      label: string;
      multiline: boolean;
      placeholder?: string;
    };

export const PROMPT_BLANK_OVERRIDES: Record<string, BlankOverrideRule[]> = {
  "ag-bilingual": [
    {
      kind: "occurrence-labels",
      token: "[LANGUAGE]",
      labels: ["Default language", "Second language"],
    },
  ],
  "seo-alt": [
    {
      kind: "span-replace",
      pattern: "[1. FILE OR DESCRIPTION]\n[2. ...]",
      fieldKey: "seo-alt:images",
      label: "Images",
      multiline: true,
      placeholder:
        "1. dish.jpg — bowl of noodles on a wood table\n2. counter.jpg — front counter in morning light",
    },
  ],
};

export type BlankField = {
  key: string;
  token: string;
  label: string;
  choices: string[];
  multiline: boolean;
  placeholder?: string;
};

export type BodySegment =
  | { kind: "text"; text: string }
  | { kind: "blank"; fieldKey: string; raw: string; label: string };

export const SAVED_FIELDS_KEY = "prompt-shelf-fields";

const BLANK_TOKEN_RE = /\[[^\]\n]{2,140}\]/g;
const MULTILINE_HINT_RE = /\bPASTE\b|\bBULLETS\b|\bLINES\b/i;

const PRESERVED_WORDS: Record<string, string> = {
  URL: "URL",
  URLS: "URLs",
  ID: "ID",
  IDS: "IDs",
  CMS: "CMS",
  FAQ: "FAQ",
  SEO: "SEO",
  HTML: "HTML",
  AI: "AI",
  "3D": "3D",
  "35MM": "35mm",
  "50MM": "50mm",
};

function formatPhrase(raw: string): string {
  const cleaned = raw.trim().replace(/^SECTION-ID$/i, "SECTION ID");
  if (!cleaned) return "";
  const words = cleaned.split(/\s+/);
  return words
    .map((word, index) => {
      const bare = word.replace(/^["'(]+|["'),.:;!?]+$/g, "");
      const upper = bare.toUpperCase();
      if (PRESERVED_WORDS[upper]) {
        return word.replace(bare, PRESERVED_WORDS[upper]);
      }
      if (/^\d/.test(bare)) {
        return word.toLowerCase();
      }
      const lower = word.toLowerCase();
      if (index === 0) {
        return lower.replace(/[a-z]/, (c) => c.toUpperCase());
      }
      return lower;
    })
    .join(" ");
}

export function parseBlankChoices(token: string): string[] {
  const inner = token.slice(1, -1).trim();
  if (!inner.includes(" / ")) return [];
  const parts = inner
    .split(/\s+\/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < 2) return [];
  return parts.map((part) => formatPhrase(part));
}

export function formatBlankLabel(token: string): string {
  const inner = token.slice(1, -1).trim();
  if (inner.includes(" / ")) {
    const parts = inner
      .split(/\s+\/\s+/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      return parts
        .map((part, idx) => {
          const phrase = formatPhrase(part);
          if (idx === 0) return phrase;
          return phrase.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
        })
        .join(" / ");
    }
  }
  return formatPhrase(inner);
}

export function isMultilineBlank(token: string): boolean {
  const inner = token.slice(1, -1).trim();
  return MULTILINE_HINT_RE.test(inner);
}

export function isAiOutputMarker(token: string): boolean {
  return AI_OUTPUT_MARKER_SET.has(token);
}

export function parsePromptBlanks(
  promptId: string,
  body: string,
): { fields: BlankField[]; segments: BodySegment[] } {
  const rules = PROMPT_BLANK_OVERRIDES[promptId] ?? [];
  const spanRules = rules.filter(
    (r): r is Extract<BlankOverrideRule, { kind: "span-replace" }> => r.kind === "span-replace",
  );
  const occRules = rules.filter(
    (r): r is Extract<BlankOverrideRule, { kind: "occurrence-labels" }> =>
      r.kind === "occurrence-labels",
  );

  // Collect span override matches first so they take priority over single-token matches.
  type MatchEntry =
    | {
        start: number;
        end: number;
        kind: "span";
        rule: Extract<BlankOverrideRule, { kind: "span-replace" }>;
      }
    | {
        start: number;
        end: number;
        kind: "token";
        token: string;
      };

  const spanMatches: MatchEntry[] = [];
  for (const rule of spanRules) {
    let searchFrom = 0;
    while (searchFrom < body.length) {
      const idx = body.indexOf(rule.pattern, searchFrom);
      if (idx === -1) break;
      spanMatches.push({
        start: idx,
        end: idx + rule.pattern.length,
        kind: "span",
        rule,
      });
      searchFrom = idx + rule.pattern.length;
    }
  }

  const allMatches: MatchEntry[] = [...spanMatches];
  BLANK_TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = BLANK_TOKEN_RE.exec(body)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    const overlapsSpan = spanMatches.some((s) => start < s.end && end > s.start);
    if (overlapsSpan) continue;
    if (isAiOutputMarker(m[0])) continue;
    allMatches.push({
      start,
      end,
      kind: "token",
      token: m[0],
    });
  }

  allMatches.sort((a, b) => a.start - b.start);

  const fields: BlankField[] = [];
  const seenKeys = new Set<string>();
  const occurrenceCounts = new Map<string, number>();
  const segments: BodySegment[] = [];

  let cursor = 0;
  for (const entry of allMatches) {
    if (entry.start < cursor) continue;
    if (entry.start > cursor) {
      segments.push({ kind: "text", text: body.slice(cursor, entry.start) });
    }

    if (entry.kind === "span") {
      const { rule } = entry;
      if (!seenKeys.has(rule.fieldKey)) {
        seenKeys.add(rule.fieldKey);
        fields.push({
          key: rule.fieldKey,
          token: rule.pattern,
          label: rule.label,
          choices: [],
          multiline: rule.multiline,
          placeholder: rule.placeholder,
        });
      }
      segments.push({
        kind: "blank",
        fieldKey: rule.fieldKey,
        raw: rule.pattern,
        label: rule.label,
      });
    } else {
      const { token } = entry;
      const occRule = occRules.find((r) => r.token === token);
      let fieldKey = token;
      let label = formatBlankLabel(token);

      if (occRule) {
        const occIndex = occurrenceCounts.get(token) ?? 0;
        occurrenceCounts.set(token, occIndex + 1);
        if (occIndex < occRule.labels.length) {
          fieldKey = `${token}#${occIndex}`;
          label = occRule.labels[occIndex];
        }
      }

      if (!seenKeys.has(fieldKey)) {
        seenKeys.add(fieldKey);
        fields.push({
          key: fieldKey,
          token,
          label,
          choices: parseBlankChoices(token),
          multiline: isMultilineBlank(token),
        });
      }

      segments.push({
        kind: "blank",
        fieldKey,
        raw: token,
        label,
      });
    }

    cursor = entry.end;
  }

  if (cursor < body.length) {
    segments.push({ kind: "text", text: body.slice(cursor) });
  }

  return { fields, segments };
}

export function renderFilledPrompt(
  segments: BodySegment[],
  valuesByKey: Record<string, string>,
): string {
  return segments
    .map((seg) => {
      if (seg.kind === "text") return seg.text;
      const val = valuesByKey[seg.fieldKey];
      return val && val.trim().length > 0 ? val : seg.raw;
    })
    .join("");
}

export function loadSavedFieldValues(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SAVED_FIELDS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveFieldValues(values: Record<string, string>) {
  try {
    localStorage.setItem(SAVED_FIELDS_KEY, JSON.stringify(values));
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export function clearSavedFieldValues() {
  try {
    localStorage.removeItem(SAVED_FIELDS_KEY);
  } catch {
    // Ignore storage errors cleanly.
  }
}
