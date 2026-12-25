import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Lock, Search, X } from "lucide-react";
import { categoryById, type PromptItem } from "@/data/catalog";

export type PaletteEntry = {
  item: PromptItem;
  isPrivate: boolean;
};

export function CommandPalette({
  open,
  entries,
  onSelect,
  onClose,
}: {
  open: boolean;
  entries: PaletteEntry[];
  onSelect: (entry: PaletteEntry) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const inputId = useId();
  const listId = useId();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(({ item }) => {
      const cat = categoryById(item.category).label;
      const hay = `${item.title} ${item.plain} ${item.tool} ${cat} ${item.body}`.toLowerCase();
      return hay.includes(q);
    });
  }, [entries, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  if (!open) return null;

  const clampedIndex = matches.length === 0 ? -1 : Math.min(activeIndex, matches.length - 1);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (matches.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % matches.length);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (matches.length === 0) return;
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
      return;
    }
    if (event.key === "Enter" && clampedIndex >= 0) {
      event.preventDefault();
      const target = matches[clampedIndex];
      if (target) {
        onSelect(target);
        onClose();
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 px-3 pt-10 pb-6 sm:pt-20"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search prompts"
        onKeyDown={handleKeyDown}
        className="flex max-h-[82dvh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-xl"
      >
        <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2">
          <Search className="ml-1 size-5 shrink-0 text-muted" aria-hidden />
          <label htmlFor={inputId} className="sr-only">
            Filter prompts by title, description, or text
          </label>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={
              clampedIndex >= 0 ? `${listId}-option-${clampedIndex}` : undefined
            }
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search prompts by title, topic, or words..."
            className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink"
            >
              <X className="size-4" aria-hidden />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line bg-paper px-3 text-xs font-medium text-ink"
          >
            Esc
          </button>
        </div>

        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Matching prompts"
          className="flex-1 overflow-y-auto p-2"
        >
          {matches.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted">
              No prompts matched "{query}".
            </li>
          ) : (
            matches.map((entry, index) => {
              const isActive = index === clampedIndex;
              return (
                <li
                  key={`${entry.isPrivate ? "priv" : "pub"}-${entry.item.id}`}
                  id={`${listId}-option-${index}`}
                  role="option"
                  aria-selected={isActive}
                  data-palette-index={index}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      onSelect(entry);
                      onClose();
                    }}
                    className={`flex min-h-12 w-full flex-col gap-0.5 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                      isActive ? "bg-ember-soft text-ink" : "hover:bg-card"
                    }`}
                  >
                    <span className="flex flex-wrap items-center gap-2 text-xs font-medium text-ember">
                      <span>
                        {categoryById(entry.item.category).label} · {entry.item.tool}
                      </span>
                      {entry.isPrivate ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-[11px] text-ink">
                          <Lock className="size-3" aria-hidden />
                          Private
                        </span>
                      ) : null}
                    </span>
                    <span className="font-display text-lg font-semibold leading-snug text-ink">
                      {entry.item.title}
                    </span>
                    <span className="line-clamp-1 text-sm text-muted">{entry.item.plain}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="hidden items-center justify-between border-t border-line bg-card px-4 py-2 text-xs text-muted sm:flex">
          <span>↑ ↓ to move · Enter to open · Esc to close</span>
          <span>{matches.length} prompts</span>
        </div>
      </div>
    </div>
  );
}
