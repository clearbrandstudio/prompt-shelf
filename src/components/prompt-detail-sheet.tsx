import { useEffect, useId, useMemo, useState } from "react";
import { Check, Copy, Lock, RotateCcw, Star } from "lucide-react";
import { categoryById, type PromptItem } from "@/data/catalog";
import {
  clearSavedFieldValues,
  loadSavedFieldValues,
  parsePromptBlanks,
  renderFilledPrompt,
  saveFieldValues,
} from "@/lib/blanks";
import { writeClipboard } from "@/lib/share";
import { Sheet } from "@/components/sheet";

type CopyMode = "filled" | "blank" | null;

export function PromptDetailSheet({
  item,
  isPrivate = false,
  isSaved = false,
  onToggleSaved,
  onClose,
}: {
  item: PromptItem;
  isPrivate?: boolean;
  isSaved?: boolean;
  onToggleSaved?: () => void;
  onClose: () => void;
}) {
  const formIdPrefix = useId();
  const parsed = useMemo(() => parsePromptBlanks(item.id, item.body), [item.id, item.body]);

  // Ephemeral values for private prompts, persisted values keyed by readable label for public/custom prompts.
  const [valuesByKey, setValuesByKey] = useState<Record<string, string>>({});
  const [hasSavedValues, setHasSavedValues] = useState(false);
  const [copiedMode, setCopiedMode] = useState<CopyMode>(null);

  useEffect(() => {
    if (isPrivate) {
      setValuesByKey({});
      setHasSavedValues(false);
      return;
    }
    const saved = loadSavedFieldValues();
    setHasSavedValues(Object.values(saved).some((v) => v.trim().length > 0));
    const initial: Record<string, string> = {};
    for (const field of parsed.fields) {
      if (typeof saved[field.label] === "string") {
        initial[field.key] = saved[field.label];
      }
    }
    setValuesByKey(initial);
  }, [item.id, isPrivate, parsed.fields]);

  useEffect(() => {
    if (!copiedMode) return;
    const timer = window.setTimeout(() => setCopiedMode(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedMode]);

  const filledText = useMemo(
    () => renderFilledPrompt(parsed.segments, valuesByKey),
    [parsed.segments, valuesByKey],
  );

  const filledCount = useMemo(
    () =>
      parsed.fields.filter((f) => {
        const v = valuesByKey[f.key];
        return Boolean(v && v.trim().length > 0);
      }).length,
    [parsed.fields, valuesByKey],
  );

  function updateField(fieldKey: string, label: string, nextValue: string) {
    setValuesByKey((prev) => ({ ...prev, [fieldKey]: nextValue }));
    if (isPrivate) return;
    const saved = loadSavedFieldValues();
    if (nextValue.length > 0) {
      saved[label] = nextValue;
    } else {
      delete saved[label];
    }
    saveFieldValues(saved);
    setHasSavedValues(Object.values(saved).some((v) => v.trim().length > 0));
  }

  function handleClearSaved() {
    if (!isPrivate) {
      clearSavedFieldValues();
      setHasSavedValues(false);
    }
    setValuesByKey({});
  }

  async function handleCopyFilled() {
    await writeClipboard(filledText);
    setCopiedMode("filled");
  }

  async function handleCopyBlank() {
    await writeClipboard(item.body);
    setCopiedMode("blank");
  }

  return (
    <Sheet
      title={item.title}
      onClose={onClose}
      footer={
        <div className="flex flex-wrap gap-2">
          {!isPrivate && onToggleSaved ? (
            <button
              type="button"
              onClick={onToggleSaved}
              className="min-h-14 min-w-14 shrink-0 rounded-full border border-line bg-card"
              aria-pressed={isSaved}
              aria-label={isSaved ? "Unsave" : "Save"}
            >
              <Star className={`mx-auto size-5 ${isSaved ? "fill-ember text-ember" : ""}`} />
            </button>
          ) : null}

          {parsed.fields.length > 0 ? (
            <button
              type="button"
              onClick={handleCopyBlank}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium text-ink"
            >
              {copiedMode === "blank" ? (
                <Check className="size-4 text-ember" aria-hidden />
              ) : (
                <Copy className="size-4" aria-hidden />
              )}
              {copiedMode === "blank" ? "Copied blank" : "Copy blank"}
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleCopyFilled}
            className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-5 text-base font-medium text-ember-ink"
          >
            {copiedMode === "filled" ? (
              <Check className="size-5" aria-hidden />
            ) : (
              <Copy className="size-5" aria-hidden />
            )}
            {copiedMode === "filled" ? "Copied" : "Copy"}
          </button>
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-medium text-ember">
          {categoryById(item.category).label} · Paste into {item.tool}
        </p>
        {isPrivate ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-ember-soft px-2.5 py-0.5 text-xs font-medium text-ink">
            <Lock className="size-3" aria-hidden />
            Private
          </span>
        ) : null}
      </div>

      <h2 className="mt-2 font-display text-3xl font-semibold leading-tight">{item.title}</h2>
      <p className="mt-3 text-lg leading-relaxed">{item.plain}</p>

      <h3 className="mt-6 text-sm font-medium tracking-wide text-muted">Do this</h3>
      <ol className="mt-2 flex flex-col gap-2">
        {item.steps.map((step, index) => (
          <li key={step} className="flex gap-3 rounded-2xl bg-ember-soft px-4 py-3">
            <span className="font-medium text-ember">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      {parsed.fields.length > 0 ? (
        <section className="mt-6" aria-labelledby={`${formIdPrefix}-blanks-heading`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3
                id={`${formIdPrefix}-blanks-heading`}
                className="text-sm font-medium tracking-wide text-muted"
              >
                Fill in the blanks ({filledCount}/{parsed.fields.length})
              </h3>
              {isPrivate ? (
                <p className="mt-0.5 text-xs text-muted">
                  Private prompt values stay in memory only and are not saved to browser storage.
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={handleClearSaved}
              disabled={!hasSavedValues && filledCount === 0}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-medium text-ink disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="size-3.5" aria-hidden />
              {isPrivate ? "Clear fields" : "Clear saved values"}
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-3">
            {parsed.fields.map((field, idx) => {
              const inputId = `${formIdPrefix}-field-${idx}`;
              const value = valuesByKey[field.key] ?? "";
              return (
                <div key={field.key} className="rounded-2xl border border-line bg-card p-3.5">
                  <label htmlFor={inputId} className="block text-sm font-medium text-ink">
                    {field.label}
                  </label>

                  {field.choices.length > 0 ? (
                    <div
                      className="mt-2 flex flex-wrap gap-2"
                      role="group"
                      aria-label={field.label}
                    >
                      {field.choices.map((choice) => {
                        const selected = value.trim().toLowerCase() === choice.trim().toLowerCase();
                        return (
                          <button
                            key={choice}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              updateField(field.key, field.label, selected ? "" : choice)
                            }
                            className={`min-h-11 rounded-full px-3.5 text-sm font-medium transition-colors ${
                              selected
                                ? "bg-ember text-ember-ink"
                                : "border border-line bg-paper text-ink hover:border-ember"
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}

                  {field.multiline ? (
                    <textarea
                      id={inputId}
                      value={value}
                      onChange={(event) => updateField(field.key, field.label, event.target.value)}
                      rows={4}
                      placeholder={field.placeholder ?? field.token}
                      className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2.5 font-sans text-base leading-relaxed text-ink placeholder:text-muted focus:border-ember"
                    />
                  ) : (
                    <input
                      id={inputId}
                      type="text"
                      value={value}
                      onChange={(event) => updateField(field.key, field.label, event.target.value)}
                      placeholder={
                        field.choices.length > 0
                          ? "Tap a choice above or type your own"
                          : field.token
                      }
                      className="mt-2 min-h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus:border-ember"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <p className="mt-6 text-sm text-muted">No blanks. You can paste this as it is.</p>
      )}

      <h3 className="mt-6 text-sm font-medium tracking-wide text-muted">Live preview</h3>
      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-card p-4 font-sans text-sm leading-relaxed">
        {parsed.segments.map((segment, index) => {
          if (segment.kind === "text") {
            return <span key={index}>{segment.text}</span>;
          }
          const value = valuesByKey[segment.fieldKey];
          if (value && value.trim().length > 0) {
            return (
              <mark key={index} className="rounded bg-ember-soft px-1 py-0.5 font-medium text-ink">
                {value}
              </mark>
            );
          }
          return (
            <span key={index} className="font-medium text-ember">
              {segment.raw}
            </span>
          );
        })}
      </pre>
    </Sheet>
  );
}
