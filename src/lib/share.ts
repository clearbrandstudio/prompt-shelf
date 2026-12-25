import { categoryById, type PromptItem } from "../data/catalog";

const SHARE_HASH_PREFIX = "#share=";

export async function writeClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

function codeFenceFor(body: string): string {
  const matches = body.match(/`{3,}/g);
  if (!matches) return "```";
  const longest = matches.reduce((max, s) => Math.max(max, s.length), 3);
  return "`".repeat(longest + 1);
}

/**
 * Formats selected prompts as clean Markdown with blanks left EMPTY (always raw item.body).
 */
export function selectedToMarkdown(items: PromptItem[]): string {
  return items
    .map((item) => {
      const cat = categoryById(item.category).label;
      const fence = codeFenceFor(item.body);
      return `## ${item.title}\n\n${cat} · ${item.tool}\n\n${fence}text\n${item.body}\n${fence}`;
    })
    .join("\n\n");
}

export function parseShareHash(hash: string): string[] | null {
  if (!hash.startsWith(SHARE_HASH_PREFIX)) return null;
  const raw = hash.slice(SHARE_HASH_PREFIX.length);
  if (!raw.trim()) return [];
  const ids = raw
    .split(",")
    .map((part) => {
      try {
        return decodeURIComponent(part).trim();
      } catch {
        return part.trim();
      }
    })
    .filter(Boolean);
  return Array.from(new Set(ids));
}

export function buildShareUrl(ids: string[], catalogIdSet: Set<string>): string | null {
  const safeIds = Array.from(new Set(ids)).filter((id) => catalogIdSet.has(id));
  if (safeIds.length === 0) return null;
  const encoded = safeIds.map((id) => encodeURIComponent(id)).join(",");
  return `${window.location.origin}${window.location.pathname}${SHARE_HASH_PREFIX}${encoded}`;
}
