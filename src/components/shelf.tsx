import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Download, Plus, Search, Star, X } from "lucide-react";
import {
  blanksIn,
  categories,
  categoryById,
  prompts,
  type CategoryId,
  type PromptItem,
} from "@/data/catalog";

const SAVED_KEY = "prompt-shelf-saved";
const CUSTOM_KEY = "prompt-shelf-custom";

const helpChoices: { label: string; detail: string; cat: CategoryId }[] = [
  { label: "A post", detail: "Facebook, Instagram, TikTok, YouTube", cat: "social" },
  { label: "A Google page", detail: "Titles, local pages, FAQs", cat: "seo" },
  { label: "A picture", detail: "Food, product, outfit, thumbnail", cat: "image" },
  { label: "A video", detail: "Fight beat, drama, food, shop", cat: "video" },
  { label: "A fancy website", detail: "3D and scroll, for Claude", cat: "web3d" },
  { label: "Teach Grok Bot", detail: "Grill me, customer check, handoff", cat: "grokbot" },
  { label: "Antigravity", detail: "Plan first, WordPress, skills", cat: "antigravity" },
  { label: "Tell a coder", detail: "Build one thing, do not redesign", cat: "vibe" },
];

function loadList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function loadCustom(): PromptItem[] {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isPrompt);
  } catch {
    return [];
  }
}

function isPrompt(value: unknown): value is PromptItem {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<PromptItem>;
  return (
    typeof v.id === "string" &&
    typeof v.title === "string" &&
    typeof v.plain === "string" &&
    typeof v.tool === "string" &&
    typeof v.body === "string" &&
    typeof v.category === "string" &&
    Array.isArray(v.steps) &&
    v.steps.length === 3
  );
}

async function writeClipboard(text: string) {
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

function toMarkdown(items: PromptItem[]) {
  return items
    .map((item) => {
      const cat = categoryById(item.category).label;
      return `## ${item.title}\n\nFor: ${item.plain}\n\nTool: ${item.tool}\nCategory: ${cat}\n\n${item.body}\n`;
    })
    .join("\n---\n\n");
}

export function Shelf() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all" | "saved">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [help, setHelp] = useState(false);
  const [adding, setAdding] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [custom, setCustom] = useState<PromptItem[]>([]);

  useEffect(() => {
    setSavedIds(loadList(SAVED_KEY));
    setCustom(loadCustom());
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const locked = Boolean(openId || help || adding);
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openId, help, adding]);

  const all = useMemo(() => [...prompts, ...custom], [custom]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((item) => {
      if (category === "saved" && !savedIds.includes(item.id)) return false;
      if (category !== "all" && category !== "saved" && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.title} ${item.plain} ${item.tool} ${item.body}`.toLowerCase();
      return hay.includes(q);
    });
  }, [all, category, query, savedIds]);

  const open = all.find((item) => item.id === openId) ?? null;

  function rememberSaved(next: string[]) {
    setSavedIds(next);
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  }

  function toggleSaved(id: string) {
    rememberSaved(savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id]);
  }

  async function copyItem(item: PromptItem) {
    await writeClipboard(item.body);
    setCopied(item.id);
  }

  function downloadLibrary() {
    const blob = new Blob([toMarkdown(all)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "prompt-shelf.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium tracking-wide text-ember">Clear Brand Studio</p>
              <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Prompt Shelf
              </h1>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
                Tap a card. Press the orange Copy button. Paste it into the tool named on the card.
                Change anything inside [square brackets].
              </p>
            </div>
            <button
              type="button"
              onClick={downloadLibrary}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium"
            >
              <Download className="size-4" aria-hidden />
              Save for Git
            </button>
          </div>

          <ol className="grid gap-3 sm:grid-cols-3">
            {[
              ["1", "Pick a card"],
              ["2", "Press Copy"],
              ["3", "Paste it"],
            ].map(([n, label]) => (
              <li
                key={n}
                className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-ember font-medium text-ember-ink">
                  {n}
                </span>
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ol>

          <label className="block">
            <span className="sr-only">Search prompts</span>
            <span className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-4 focus-within:border-ember">
              <Search className="size-5 text-muted" aria-hidden />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What do you need? Try facebook, grill, food, website"
                className="w-full bg-transparent py-3 text-base outline-none placeholder:text-muted"
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="min-h-11 min-w-11 text-muted" aria-label="Clear search">
                  <X className="mx-auto size-4" />
                </button>
              ) : null}
            </span>
          </label>

          <div className="flex flex-wrap gap-2">
            <FilterChip active={category === "all"} onClick={() => setCategory("all")}>
              All {all.length}
            </FilterChip>
            <FilterChip active={category === "saved"} onClick={() => setCategory("saved")}>
              Saved {savedIds.length}
            </FilterChip>
            {categories.map((cat) => (
              <FilterChip
                key={cat.id}
                active={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </FilterChip>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold">
              {category === "all"
                ? "Every prompt"
                : category === "saved"
                  ? "Saved on this browser"
                  : categoryById(category).label}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {category === "all"
                ? "New ones you add stay on this browser until you download them for the repo."
                : category === "saved"
                  ? "Stars stay on this browser only."
                  : categoryById(category).blurb}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setHelp(true)}
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium"
            >
              I am not sure
            </button>
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink"
            >
              <Plus className="size-4" aria-hidden />
              Add one we learned
            </button>
          </div>
        </div>

        {category === "all" && !query ? (
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className="rounded-2xl border border-line bg-card p-4 text-left hover:border-ember"
              >
                <p className="text-xs font-medium tracking-wide text-ember">{cat.kid}</p>
                <p className="mt-1 font-display text-xl font-semibold">{cat.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{cat.blurb}</p>
              </button>
            ))}
          </div>
        ) : null}

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-line bg-card px-5 py-10 text-center">
            <p className="font-display text-2xl font-semibold">Nothing matched.</p>
            <p className="mt-2 text-muted">Try a simpler word, like facebook, video, or grill.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setHelp(true);
              }}
              className="mt-5 min-h-11 rounded-full bg-ember px-5 font-medium text-ember-ink"
            >
              Help me pick
            </button>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {visible.map((item) => (
              <li key={item.id}>
                <article className="rounded-2xl border border-line bg-card p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <button
                      type="button"
                      onClick={() => setOpenId(item.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-xs font-medium tracking-wide text-ember">
                        {categoryById(item.category).label} · {item.tool}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-muted">{item.plain}</p>
                    </button>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSaved(item.id)}
                        aria-pressed={savedIds.includes(item.id)}
                        aria-label={savedIds.includes(item.id) ? "Unsave" : "Save"}
                        className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-line"
                      >
                        <Star
                          className={`size-5 ${savedIds.includes(item.id) ? "fill-ember text-ember" : "text-ink"}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => copyItem(item)}
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-5 font-medium text-ember-ink sm:flex-none"
                      >
                        {copied === item.id ? <Check className="size-4" /> : <Copy className="size-4" />}
                        {copied === item.id ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </main>

      {copied && !open ? (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto w-[min(100%-2rem,28rem)] rounded-2xl bg-ink px-4 py-3 text-center text-sm text-ember-ink">
          Copied. Paste it now. Change the [brackets] first if you see any.
        </div>
      ) : null}

      {open ? (
        <Sheet title={open.title} onClose={() => setOpenId(null)}>
          <p className="text-sm font-medium text-ember">
            {categoryById(open.category).label} · Paste into {open.tool}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight">{open.title}</h2>
          <p className="mt-3 text-lg leading-relaxed">{open.plain}</p>

          <h3 className="mt-6 text-sm font-medium tracking-wide text-muted">Do this</h3>
          <ol className="mt-2 flex flex-col gap-2">
            {open.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-2xl bg-ember-soft px-4 py-3">
                <span className="font-medium text-ember">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          {blanksIn(open.body).length > 0 ? (
            <>
              <h3 className="mt-6 text-sm font-medium tracking-wide text-muted">
                Change these words
              </h3>
              <ul className="mt-2 flex flex-col gap-2">
                {blanksIn(open.body).map((blank) => (
                  <li key={blank} className="rounded-xl border border-line bg-card px-3 py-2 font-medium">
                    {blank}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6 text-sm text-muted">No blanks. You can paste this as it is.</p>
          )}

          <h3 className="mt-6 text-sm font-medium tracking-wide text-muted">The prompt</h3>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-card p-4 font-sans text-sm leading-relaxed">
            {open.body}
          </pre>

          <div className="sticky bottom-0 mt-5 flex gap-2 bg-paper py-3">
            <button
              type="button"
              onClick={() => toggleSaved(open.id)}
              className="min-h-14 min-w-14 rounded-full border border-line bg-card"
              aria-label={savedIds.includes(open.id) ? "Unsave" : "Save"}
            >
              <Star className={`mx-auto size-5 ${savedIds.includes(open.id) ? "fill-ember text-ember" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => copyItem(open)}
              className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-5 text-base font-medium text-ember-ink"
            >
              {copied === open.id ? <Check className="size-5" /> : <Copy className="size-5" />}
              {copied === open.id ? "Copied. Go paste it." : "Copy this prompt"}
            </button>
          </div>
        </Sheet>
      ) : null}

      {help ? (
        <Sheet title="What do you want to make?" onClose={() => setHelp(false)}>
          <p className="text-lg leading-relaxed">Tap one. You will see only those prompts.</p>
          <div className="mt-4 grid gap-3">
            {helpChoices.map((choice) => (
              <button
                key={choice.cat}
                type="button"
                onClick={() => {
                  setCategory(choice.cat);
                  setQuery("");
                  setHelp(false);
                }}
                className="rounded-2xl border border-line bg-card px-4 py-4 text-left hover:border-ember"
              >
                <span className="block font-display text-2xl font-semibold">{choice.label}</span>
                <span className="mt-1 block text-sm text-muted">{choice.detail}</span>
              </button>
            ))}
          </div>
        </Sheet>
      ) : null}

      {adding ? (
        <AddSheet
          onClose={() => setAdding(false)}
          onSave={(item) => {
            const next = [item, ...custom];
            setCustom(next);
            localStorage.setItem(CUSTOM_KEY, JSON.stringify(next));
            setAdding(false);
            setOpenId(item.id);
            setCategory("all");
          }}
        />
      ) : null}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 rounded-full px-4 text-sm font-medium ${
        active ? "bg-ember text-ember-ink" : "border border-line bg-card text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 sm:items-center sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[100dvh] w-full overflow-y-auto bg-paper px-4 py-4 sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-3xl sm:border sm:border-line sm:px-6"
      >
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium"
          >
            <X className="size-4" aria-hidden />
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function AddSheet({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (item: PromptItem) => void;
}) {
  const [title, setTitle] = useState("");
  const [plain, setPlain] = useState("");
  const [tool, setTool] = useState("Grok Bot");
  const [category, setCategory] = useState<CategoryId>("grokbot");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  return (
    <Sheet title="Add a prompt" onClose={onClose}>
      <h2 className="font-display text-3xl font-semibold">Add one we learned</h2>
      <p className="mt-2 text-muted">
        It stays on this browser. Use Save for Git when you want it in the private repo.
      </p>
      <form
        className="mt-5 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!title.trim() || !body.trim()) {
            setError("Add a name and the prompt. Those two are required.");
            return;
          }
          onSave({
            id: `custom-${Date.now()}`,
            title: title.trim(),
            plain: plain.trim() || "A prompt we added ourselves.",
            tool: tool.trim() || "Any",
            category,
            steps: [
              "Read what this prompt is for.",
              "Change any words in [brackets].",
              "Press Copy and paste it into the tool.",
            ],
            body: body.trim(),
          });
        }}
      >
        <Field label="Name" value={title} onChange={setTitle} placeholder="Grill the menu page" />
        <Field
          label="What it is for, in one sentence"
          value={plain}
          onChange={setPlain}
          placeholder="Use this when the page sounds like a robot."
        />
        <label className="block text-sm font-medium">
          Where to paste it
          <input
            value={tool}
            onChange={(event) => setTool(event.target.value)}
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none focus:border-ember"
          />
        </label>
        <label className="block text-sm font-medium">
          Shelf
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as CategoryId)}
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none focus:border-ember"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          The prompt
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={8}
            placeholder="Paste the prompt. Put words to change inside [BRACKETS]."
            className="mt-1 w-full rounded-2xl border border-line bg-card px-3 py-3 font-sans text-base font-normal leading-relaxed outline-none focus:border-ember"
          />
        </label>
        {error ? <p className="text-sm font-medium text-ember">{error}</p> : null}
        <button
          type="submit"
          className="min-h-14 rounded-full bg-ember text-base font-medium text-ember-ink"
        >
          Put it on the shelf
        </button>
      </form>
    </Sheet>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none placeholder:text-muted focus:border-ember"
      />
    </label>
  );
}
