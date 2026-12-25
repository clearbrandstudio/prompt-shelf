import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Check,
  CheckSquare,
  Copy,
  Download,
  Link2,
  Lock,
  Plus,
  Search,
  Star,
  Unlock,
  X,
} from "lucide-react";
import {
  categories,
  categoryById,
  prompts,
  type CategoryId,
  type PromptItem,
} from "@/data/catalog";
import {
  AUTO_LOCK_MS,
  decryptPrivatePrompts,
  downloadEncryptedVault,
  encryptPrivatePrompts,
  loadStoredVault,
  mergePrivatePrompts,
  saveStoredVault,
  VaultError,
} from "@/lib/private-vault";
import { buildShareUrl, parseShareHash, selectedToMarkdown, writeClipboard } from "@/lib/share";
import { CommandPalette, type PaletteEntry } from "@/components/command-palette";
import { PrivateVaultSection } from "@/components/private-vault-section";
import { PromptDetailSheet } from "@/components/prompt-detail-sheet";
import { Sheet } from "@/components/sheet";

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

type ActiveCategory = CategoryId | "all" | "saved" | "private";
type OpenTarget = { item: PromptItem; isPrivate: boolean } | null;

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
  const [category, setCategory] = useState<ActiveCategory>("all");
  const [openTarget, setOpenTarget] = useState<OpenTarget>(null);
  const [help, setHelp] = useState(false);
  const [adding, setAdding] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [custom, setCustom] = useState<PromptItem[]>([]);

  // Multi-select & share state
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [shareIds, setShareIds] = useState<string[] | null>(null);

  // Encrypted private vault state (plaintext lives only in memory while unlocked)
  const [hasVault, setHasVault] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [privatePrompts, setPrivatePrompts] = useState<PromptItem[]>([]);
  const [idleLockedMessage, setIdleLockedMessage] = useState<string | null>(null);
  const passphraseRef = useRef<string | null>(null);

  const catalogIdSet = useMemo(() => new Set(prompts.map((p) => p.id)), []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    setSavedIds(loadList(SAVED_KEY));
    setCustom(loadCustom());
    setHasVault(Boolean(loadStoredVault()));
    setShareIds(parseShareHash(window.location.hash));

    function onHashChange() {
      setShareIds(parseShareHash(window.location.hash));
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    function onGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const locked = Boolean(openTarget || help || adding || paletteOpen);
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openTarget, help, adding, paletteOpen]);

  const lockVault = useCallback((reason?: string) => {
    passphraseRef.current = null;
    setPrivatePrompts([]);
    setVaultUnlocked(false);
    setOpenTarget((current) => (current?.isPrivate ? null : current));
    if (reason) {
      setIdleLockedMessage(reason);
    }
  }, []);

  // Auto-lock private vault after 15 minutes of inactivity.
  useEffect(() => {
    if (!vaultUnlocked) return;
    let timer = window.setTimeout(() => {
      lockVault("Locked after 15 minutes of inactivity.");
    }, AUTO_LOCK_MS);

    function resetIdleTimer() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        lockVault("Locked after 15 minutes of inactivity.");
      }, AUTO_LOCK_MS);
    }

    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "input", "scroll"];
    for (const evt of events) {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    }
    return () => {
      window.clearTimeout(timer);
      for (const evt of events) {
        window.removeEventListener(evt, resetIdleTimer);
      }
    };
  }, [vaultUnlocked, lockVault]);

  // Clear passphrase ref on unmount.
  useEffect(() => {
    return () => {
      passphraseRef.current = null;
    };
  }, []);

  const allPublicAndCustom = useMemo(() => [...prompts, ...custom], [custom]);

  const sharedItems = useMemo(() => {
    if (shareIds === null) return null;
    const byId = new Map(prompts.map((p) => [p.id, p]));
    return shareIds
      .map((id) => byId.get(id))
      .filter((item): item is PromptItem => Boolean(item));
  }, [shareIds]);

  const visible = useMemo(() => {
    const source = sharedItems !== null ? sharedItems : allPublicAndCustom;
    const q = query.trim().toLowerCase();
    return source.filter((item) => {
      if (sharedItems === null) {
        if (category === "private") return false;
        if (category === "saved" && !savedIds.includes(item.id)) return false;
        if (category !== "all" && category !== "saved" && item.category !== category) return false;
      }
      if (!q) return true;
      const hay = `${item.title} ${item.plain} ${item.tool} ${item.body}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allPublicAndCustom, sharedItems, category, query, savedIds]);

  const paletteEntries = useMemo<PaletteEntry[]>(() => {
    const pub = allPublicAndCustom.map((item) => ({ item, isPrivate: false }));
    if (!vaultUnlocked) return pub;
    const priv = privatePrompts.map((item) => ({ item, isPrivate: true }));
    return [...priv, ...pub];
  }, [allPublicAndCustom, privatePrompts, vaultUnlocked]);

  const selectedItems = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    return allPublicAndCustom.filter((item) => selectedSet.has(item.id));
  }, [allPublicAndCustom, selectedIds]);

  const shareableSelectedCount = useMemo(
    () => selectedIds.filter((id) => catalogIdSet.has(id)).length,
    [selectedIds, catalogIdSet],
  );

  function rememberSaved(next: string[]) {
    setSavedIds(next);
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  }

  function toggleSaved(id: string) {
    rememberSaved(savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id]);
  }

  function toggleSelected(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function exitSelectMode() {
    setSelectMode(false);
    setSelectedIds([]);
  }

  function clearShareFilter() {
    setShareIds(null);
    if (window.location.hash.startsWith("#share=")) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
  }

  async function copyItem(item: PromptItem) {
    await writeClipboard(item.body);
    setCopiedId(item.id);
    showToast("Copied. Paste it now. Change the [brackets] first if you see any.");
  }

  async function handleCopySelected() {
    if (selectedItems.length === 0) return;
    await writeClipboard(selectedToMarkdown(selectedItems));
    showToast(
      `Copied ${selectedItems.length} prompt${selectedItems.length === 1 ? "" : "s"} as Markdown (blanks left empty).`,
    );
  }

  async function handleCopyShareLink() {
    const url = buildShareUrl(selectedIds, catalogIdSet);
    if (!url) {
      showToast("Only built-in library prompts can be placed in a share link.");
      return;
    }
    await writeClipboard(url);
    const skipped = selectedIds.length - shareableSelectedCount;
    showToast(
      skipped > 0
        ? `Share link copied (${shareableSelectedCount} library prompts; ${skipped} local-only skipped).`
        : `Share link copied (${shareableSelectedCount} prompt${shareableSelectedCount === 1 ? "" : "s"}).`,
    );
  }

  function downloadLibrary() {
    // Public catalog + unencrypted custom prompts only. Never includes private prompts.
    const blob = new Blob([toMarkdown(allPublicAndCustom)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "prompt-shelf.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleCreateVault(passphrase: string) {
    const envelope = await encryptPrivatePrompts([], passphrase);
    saveStoredVault(envelope);
    passphraseRef.current = passphrase;
    setPrivatePrompts([]);
    setHasVault(true);
    setVaultUnlocked(true);
    setIdleLockedMessage(null);
  }

  async function handleUnlockVault(passphrase: string) {
    const stored = loadStoredVault();
    if (!stored) {
      throw new VaultError("INVALID_FILE", "No encrypted vault found in this browser.");
    }
    const decrypted = await decryptPrivatePrompts(stored, passphrase);
    passphraseRef.current = passphrase;
    setPrivatePrompts(decrypted);
    setVaultUnlocked(true);
    setIdleLockedMessage(null);
  }

  async function persistPrivatePrompts(nextItems: PromptItem[], overridePassphrase?: string) {
    const passphrase = overridePassphrase ?? passphraseRef.current;
    if (!passphrase) {
      throw new VaultError("WRONG_PASSPHRASE", "Unlock your private vault first.");
    }
    const envelope = await encryptPrivatePrompts(nextItems, passphrase);
    saveStoredVault(envelope);
    passphraseRef.current = passphrase;
    setPrivatePrompts(nextItems);
    setHasVault(true);
    setVaultUnlocked(true);
    setIdleLockedMessage(null);
  }

  async function handleSavePrivatePrompt(item: PromptItem) {
    const exists = privatePrompts.some((p) => p.id === item.id);
    const next = exists
      ? privatePrompts.map((p) => (p.id === item.id ? item : p))
      : [item, ...privatePrompts];
    await persistPrivatePrompts(next);
    setOpenTarget((cur) => (cur?.isPrivate && cur.item.id === item.id ? { item, isPrivate: true } : cur));
  }

  async function handleDeletePrivatePrompt(id: string) {
    const next = privatePrompts.filter((p) => p.id !== id);
    await persistPrivatePrompts(next);
    setOpenTarget((cur) => (cur?.isPrivate && cur.item.id === id ? null : cur));
  }

  function handleExportVault() {
    const stored = loadStoredVault();
    if (!stored) return;
    downloadEncryptedVault(stored);
    showToast("Encrypted backup downloaded (prompt-shelf-private.json).");
  }

  async function handleImportVault(
    imported: PromptItem[],
    mode: "merge" | "replace",
    importPassphrase: string,
  ) {
    if (mode === "merge" && vaultUnlocked && passphraseRef.current) {
      const merged = mergePrivatePrompts(privatePrompts, imported);
      await persistPrivatePrompts(merged, passphraseRef.current);
      return;
    }
    const activePass = vaultUnlocked && passphraseRef.current ? passphraseRef.current : importPassphrase;
    await persistPrivatePrompts(imported, activePass);
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium tracking-wide text-ember">Clear Brand Studio</p>
              <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Prompt Shelf
              </h1>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
                Tap a card, fill in any [square brackets], and copy. Keep private prompts locked
                with a passphrase in this browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 text-sm font-medium text-ink hover:border-ember"
              >
                <Search className="size-4 text-ember" aria-hidden />
                <span className="sm:hidden">Search prompts</span>
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-line bg-paper px-1.5 py-0.5 font-sans text-[11px] text-muted sm:inline">
                  ⌘K
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => (selectMode ? exitSelectMode() : setSelectMode(true))}
                aria-pressed={selectMode}
                className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium ${
                  selectMode
                    ? "bg-ink text-ember-ink"
                    : "border border-line bg-card text-ink hover:border-ember"
                }`}
              >
                <CheckSquare className="size-4" aria-hidden />
                {selectMode ? "Done selecting" : "Select"}
              </button>
              <button
                type="button"
                onClick={downloadLibrary}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 text-sm font-medium hover:border-ember"
              >
                <Download className="size-4" aria-hidden />
                Save for Git
              </button>
            </div>
          </div>

          <ol className="hidden gap-3 sm:grid sm:grid-cols-3">
            {[
              ["1", "Pick a card"],
              ["2", "Fill the blanks"],
              ["3", "Copy and paste"],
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
            <span className="sr-only">Filter prompts on page</span>
            <span className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-4 focus-within:border-ember">
              <Search className="size-5 shrink-0 text-muted" aria-hidden />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What do you need? Try facebook, grill, food, brief"
                className="min-w-0 w-full bg-transparent py-3 text-base outline-none placeholder:text-muted"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="min-h-11 min-w-11 shrink-0 text-muted"
                  aria-label="Clear search"
                >
                  <X className="mx-auto size-4" />
                </button>
              ) : null}
            </span>
          </label>

          <div
            className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="group"
            aria-label="Prompt categories"
          >
            <FilterChip
              active={category === "all" && sharedItems === null}
              onClick={() => {
                if (sharedItems !== null) clearShareFilter();
                setCategory("all");
              }}
            >
              All {allPublicAndCustom.length}
            </FilterChip>
            <FilterChip
              active={category === "saved" && sharedItems === null}
              onClick={() => {
                if (sharedItems !== null) clearShareFilter();
                setCategory("saved");
              }}
            >
              Saved {savedIds.length}
            </FilterChip>
            <FilterChip
              active={category === "private" && sharedItems === null}
              onClick={() => {
                if (sharedItems !== null) clearShareFilter();
                setCategory("private");
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                {vaultUnlocked ? (
                  <Unlock className="size-3.5" aria-hidden />
                ) : (
                  <Lock className="size-3.5" aria-hidden />
                )}
                Private{vaultUnlocked ? ` ${privatePrompts.length}` : ""}
              </span>
            </FilterChip>
            {categories.map((cat) => (
              <FilterChip
                key={cat.id}
                active={category === cat.id && sharedItems === null}
                onClick={() => {
                  if (sharedItems !== null) clearShareFilter();
                  setCategory(cat.id);
                }}
              >
                {cat.label}
              </FilterChip>
            ))}
          </div>
        </div>
      </header>

      <main className={`mx-auto max-w-5xl px-4 py-6 sm:px-6 ${selectMode ? "pb-32" : ""}`}>
        {sharedItems !== null ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ember/40 bg-ember-soft px-4 py-3.5">
            <div>
              <p className="text-sm font-semibold text-ink">Shared selection</p>
              <p className="text-sm text-muted">
                Showing {sharedItems.length} shared prompt{sharedItems.length === 1 ? "" : "s"} from
                this link.
              </p>
            </div>
            <button
              type="button"
              onClick={clearShareFilter}
              className="min-h-11 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink"
            >
              Show all
            </button>
          </div>
        ) : null}

        {category === "private" && sharedItems === null ? (
          <PrivateVaultSection
            hasVault={hasVault}
            unlocked={vaultUnlocked}
            prompts={privatePrompts}
            idleLockedMessage={idleLockedMessage}
            onCreateVault={handleCreateVault}
            onUnlockVault={handleUnlockVault}
            onLockVault={() => lockVault()}
            onSavePrompt={handleSavePrivatePrompt}
            onDeletePrompt={handleDeletePrivatePrompt}
            onExportVault={handleExportVault}
            onImportVault={handleImportVault}
            onOpenPrompt={(item) => setOpenTarget({ item, isPrivate: true })}
          />
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {sharedItems !== null
                    ? "Shared selection"
                    : category === "all"
                      ? "Every prompt"
                      : category === "saved"
                        ? "Saved on this browser"
                        : category === "private"
                          ? "My private prompts"
                          : categoryById(category).label}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {sharedItems !== null
                    ? "Public library prompts from the share link."
                    : category === "all"
                      ? "New ones you add stay on this browser until you download them for the repo."
                      : category === "saved"
                        ? "Stars stay on this browser only."
                        : category === "private"
                          ? "Encrypted in this browser only."
                          : categoryById(category).blurb}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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

            {sharedItems === null && category === "all" && !query && !selectMode ? (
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
                <p className="mt-2 text-muted">
                  {sharedItems !== null
                    ? "None of the prompt IDs in this share link matched the library."
                    : "Try a simpler word, like facebook, video, or grill."}
                </p>
                {sharedItems !== null ? (
                  <button
                    type="button"
                    onClick={clearShareFilter}
                    className="mt-5 min-h-11 rounded-full bg-ember px-5 font-medium text-ember-ink"
                  >
                    Show all prompts
                  </button>
                ) : (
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
                )}
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {visible.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <article
                        className={`rounded-2xl border bg-card p-4 transition-colors sm:p-5 ${
                          selectMode && isSelected ? "border-ember bg-ember-soft/35" : "border-line"
                        }`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                          <div className="flex min-w-0 flex-1 items-start gap-3">
                            {selectMode ? (
                              <label className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleSelected(item.id)}
                                  aria-label={`Select ${item.title}`}
                                  className="size-5 accent-[var(--color-ember)]"
                                />
                              </label>
                            ) : null}
                            <button
                              type="button"
                              onClick={() =>
                                selectMode
                                  ? toggleSelected(item.id)
                                  : setOpenTarget({ item, isPrivate: false })
                              }
                              className="min-w-0 flex-1 text-left"
                            >
                              <p className="text-xs font-medium tracking-wide text-ember">
                                {categoryById(item.category).label} · {item.tool}
                              </p>
                              <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
                                {item.title}
                              </h3>
                              <p className="mt-2 text-base leading-relaxed text-muted">
                                {item.plain}
                              </p>
                            </button>
                          </div>

                          <div className="flex shrink-0 gap-2">
                            <button
                              type="button"
                              onClick={() => toggleSaved(item.id)}
                              aria-pressed={savedIds.includes(item.id)}
                              aria-label={savedIds.includes(item.id) ? "Unsave" : "Save"}
                              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-line bg-card"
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
                              {copiedId === item.id ? (
                                <Check className="size-4" aria-hidden />
                              ) : (
                                <Copy className="size-4" aria-hidden />
                              )}
                              {copiedId === item.id ? "Copied" : "Copy"}
                            </button>
                          </div>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}

            {sharedItems === null ? (
              <PrivateVaultSection
                hasVault={hasVault}
                unlocked={vaultUnlocked}
                prompts={privatePrompts}
                idleLockedMessage={idleLockedMessage}
                onCreateVault={handleCreateVault}
                onUnlockVault={handleUnlockVault}
                onLockVault={() => lockVault()}
                onSavePrompt={handleSavePrivatePrompt}
                onDeletePrompt={handleDeletePrivatePrompt}
                onExportVault={handleExportVault}
                onImportVault={handleImportVault}
                onOpenPrompt={(item) => setOpenTarget({ item, isPrivate: true })}
              />
            ) : null}
          </>
        )}
      </main>

      {selectMode ? (
        <div
          role="region"
          aria-label="Selection actions"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
            <p className="text-sm font-semibold text-ink">
              {selectedIds.length} selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={handleCopySelected}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink disabled:opacity-50"
              >
                <Copy className="size-4" aria-hidden />
                Copy selected
              </button>
              <button
                type="button"
                disabled={shareableSelectedCount === 0}
                onClick={handleCopyShareLink}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-4 text-sm font-medium text-ink disabled:opacity-50"
              >
                <Link2 className="size-4" aria-hidden />
                Share link
              </button>
              <button
                type="button"
                disabled={selectedIds.length === 0}
                onClick={() => setSelectedIds([])}
                className="min-h-11 rounded-full border border-line bg-card px-3.5 text-sm font-medium text-ink disabled:opacity-50"
              >
                Clear selection
              </button>
              <button
                type="button"
                onClick={exitSelectMode}
                className="min-h-11 rounded-full border border-line bg-card px-3.5 text-sm font-medium text-muted hover:text-ink"
              >
                Exit select
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast && !openTarget ? (
        <div
          role="status"
          aria-live="polite"
          className={`fixed inset-x-0 z-30 mx-auto w-[min(100%-2rem,30rem)] rounded-2xl bg-ink px-4 py-3 text-center text-sm text-ember-ink ${
            selectMode ? "bottom-20" : "bottom-4"
          }`}
        >
          {toast}
        </div>
      ) : null}

      {openTarget ? (
        <PromptDetailSheet
          item={openTarget.item}
          isPrivate={openTarget.isPrivate}
          isSaved={!openTarget.isPrivate && savedIds.includes(openTarget.item.id)}
          onToggleSaved={
            openTarget.isPrivate ? undefined : () => toggleSaved(openTarget.item.id)
          }
          onClose={() => setOpenTarget(null)}
        />
      ) : null}

      <CommandPalette
        open={paletteOpen}
        entries={paletteEntries}
        onSelect={(entry) => setOpenTarget(entry)}
        onClose={() => setPaletteOpen(false)}
      />

      {help ? (
        <Sheet title="What do you want to make?" onClose={() => setHelp(false)}>
          <p className="text-lg leading-relaxed">Tap one. You will see only those prompts.</p>
          <div className="mt-4 grid gap-3">
            {helpChoices.map((choice) => (
              <button
                key={choice.cat}
                type="button"
                onClick={() => {
                  if (sharedItems !== null) clearShareFilter();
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
            setOpenTarget({ item, isPrivate: false });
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
      className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-medium ${
        active ? "bg-ember text-ember-ink" : "border border-line bg-card text-ink"
      }`}
    >
      {children}
    </button>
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
        It stays on this browser. Use Save for Git when you want it in the repo.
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
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal focus:border-ember"
          />
        </label>
        <label className="block text-sm font-medium">
          Shelf
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as CategoryId)}
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal focus:border-ember"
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
            className="mt-1 w-full rounded-2xl border border-line bg-card px-3 py-3 font-sans text-base font-normal leading-relaxed focus:border-ember"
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
        className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal placeholder:text-muted focus:border-ember"
      />
    </label>
  );
}
