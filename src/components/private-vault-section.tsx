import { useEffect, useId, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Lock,
  Pencil,
  Plus,
  Trash2,
  Unlock,
  Upload,
} from "lucide-react";
import { categories, categoryById, type CategoryId, type PromptItem } from "@/data/catalog";
import {
  decryptPrivatePrompts,
  isEncryptedVaultEnvelope,
  isWebCryptoAvailable,
  VaultError,
  type EncryptedVaultEnvelope,
} from "@/lib/private-vault";
import { writeClipboard } from "@/lib/share";
import { Sheet } from "@/components/sheet";

type ImportStep =
  | { stage: "pick" }
  | { stage: "decrypt"; fileName: string; envelope: EncryptedVaultEnvelope }
  | { stage: "mode"; fileName: string; passphrase: string; imported: PromptItem[] };

export function PrivateVaultSection({
  hasVault,
  unlocked,
  prompts,
  idleLockedMessage,
  onCreateVault,
  onUnlockVault,
  onLockVault,
  onSavePrompt,
  onDeletePrompt,
  onExportVault,
  onImportVault,
  onOpenPrompt,
}: {
  hasVault: boolean;
  unlocked: boolean;
  prompts: PromptItem[];
  idleLockedMessage: string | null;
  onCreateVault: (passphrase: string) => Promise<void>;
  onUnlockVault: (passphrase: string) => Promise<void>;
  onLockVault: () => void;
  onSavePrompt: (item: PromptItem) => Promise<void>;
  onDeletePrompt: (id: string) => Promise<void>;
  onExportVault: () => void;
  onImportVault: (
    items: PromptItem[],
    mode: "merge" | "replace",
    importPassphrase: string,
  ) => Promise<void>;
  onOpenPrompt: (item: PromptItem) => void;
}) {
  const idPrefix = useId();
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");
  const [unlockPass, setUnlockPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [editing, setEditing] = useState<PromptItem | "new" | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);

  const [cryptoSupported, setCryptoSupported] = useState(true);

  useEffect(() => {
    setCryptoSupported(isWebCryptoAvailable());
  }, []);

  async function handleSetup(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!pass1) {
      setError("Enter a passphrase first.");
      return;
    }
    if (pass1 !== pass2) {
      setError("Both passphrases must match.");
      return;
    }
    setBusy(true);
    try {
      await onCreateVault(pass1);
      setPass1("");
      setPass2("");
      setStatusNote("Private vault created on this browser.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not set up private vault.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUnlock(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setStatusNote("");
    if (!unlockPass) {
      setError("Enter your passphrase.");
      return;
    }
    setBusy(true);
    try {
      await onUnlockVault(unlockPass);
      setUnlockPass("");
    } catch (err) {
      if (err instanceof VaultError) {
        setError(err.message);
      } else {
        setError("Wrong passphrase. Try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCopyPrivate(item: PromptItem) {
    await writeClipboard(item.body);
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 2200);
  }

  return (
    <section
      aria-labelledby={`${idPrefix}-heading`}
      className="mt-10 rounded-3xl border border-line bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-ember">
            {unlocked ? <Unlock className="size-3.5" aria-hidden /> : <Lock className="size-3.5" aria-hidden />}
            Browser-only · AES-GCM encrypted
          </p>
          <h2 id={`${idPrefix}-heading`} className="mt-1 font-display text-2xl font-semibold">
            My private prompts
          </h2>
          <p className="mt-1 text-sm text-muted">
            Encrypted in this browser only. Never uploaded, never in a share link.{" "}
            <strong className="font-medium text-ink">
              If you forget this passphrase, it cannot be recovered.
            </strong>
          </p>
        </div>

        {unlocked ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setEditing("new")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink"
            >
              <Plus className="size-4" aria-hidden />
              Add private
            </button>
            <button
              type="button"
              onClick={onExportVault}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
            >
              <Download className="size-4" aria-hidden />
              Export
            </button>
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
            >
              <Upload className="size-4" aria-hidden />
              Import
            </button>
            <button
              type="button"
              onClick={() => {
                setStatusNote("");
                setConfirmDeleteId(null);
                onLockVault();
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
            >
              <Lock className="size-4" aria-hidden />
              Lock
            </button>
          </div>
        ) : null}
      </div>

      {!cryptoSupported ? (
        <p className="mt-4 rounded-2xl border border-line bg-ember-soft px-4 py-3 text-sm text-ink">
          Web Crypto is not available here. Open Prompt Shelf over HTTPS or localhost to use
          encrypted private prompts.
        </p>
      ) : null}

      {idleLockedMessage && !unlocked ? (
        <p className="mt-4 rounded-2xl border border-line bg-ember-soft px-4 py-3 text-sm text-ink">
          {idleLockedMessage}
        </p>
      ) : null}

      {statusNote ? (
        <p className="mt-4 rounded-2xl border border-line bg-paper px-4 py-2.5 text-sm text-ink">
          {statusNote}
        </p>
      ) : null}

      {!hasVault && !unlocked ? (
        <form onSubmit={handleSetup} className="mt-5 flex max-w-md flex-col gap-3">
          <div>
            <label htmlFor={`${idPrefix}-new-pass`} className="block text-sm font-medium">
              Set a passphrase
            </label>
            <input
              id={`${idPrefix}-new-pass`}
              type="password"
              autoComplete="new-password"
              value={pass1}
              onChange={(event) => setPass1(event.target.value)}
              placeholder="Choose a passphrase you will remember"
              className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-paper px-3 text-base placeholder:text-muted focus:border-ember"
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-confirm-pass`} className="block text-sm font-medium">
              Repeat passphrase
            </label>
            <input
              id={`${idPrefix}-confirm-pass`}
              type="password"
              autoComplete="new-password"
              value={pass2}
              onChange={(event) => setPass2(event.target.value)}
              placeholder="Type it a second time"
              className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-paper px-3 text-base placeholder:text-muted focus:border-ember"
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm font-medium text-ember">
              {error}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={busy || !cryptoSupported}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-5 text-sm font-medium text-ember-ink disabled:opacity-50"
            >
              <Lock className="size-4" aria-hidden />
              {busy ? "Setting up..." : "Set passphrase"}
            </button>
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              disabled={!cryptoSupported}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink disabled:opacity-50"
            >
              <Upload className="size-4" aria-hidden />
              Import backup
            </button>
          </div>
        </form>
      ) : null}

      {hasVault && !unlocked ? (
        <form onSubmit={handleUnlock} className="mt-5 flex max-w-md flex-col gap-3">
          <div>
            <label htmlFor={`${idPrefix}-unlock-pass`} className="block text-sm font-medium">
              Passphrase
            </label>
            <input
              id={`${idPrefix}-unlock-pass`}
              type="password"
              autoComplete="current-password"
              value={unlockPass}
              onChange={(event) => setUnlockPass(event.target.value)}
              placeholder="Enter passphrase to unlock"
              className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-paper px-3 text-base placeholder:text-muted focus:border-ember"
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm font-medium text-ember">
              {error}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={busy || !cryptoSupported}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-5 text-sm font-medium text-ember-ink disabled:opacity-50"
            >
              <Unlock className="size-4" aria-hidden />
              {busy ? "Unlocking..." : "Unlock"}
            </button>
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              disabled={!cryptoSupported}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink disabled:opacity-50"
            >
              <Upload className="size-4" aria-hidden />
              Import backup
            </button>
          </div>
        </form>
      ) : null}

      {unlocked ? (
        <div className="mt-5">
          {prompts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-paper px-4 py-8 text-center">
              <p className="font-medium text-ink">No private prompts yet.</p>
              <p className="mt-1 text-sm text-muted">
                Add one here or import an encrypted backup file.
              </p>
              <button
                type="button"
                onClick={() => setEditing("new")}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-5 text-sm font-medium text-ember-ink"
              >
                <Plus className="size-4" aria-hidden />
                Add private prompt
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {prompts.map((item) => (
                <li key={item.id}>
                  <article className="rounded-2xl border border-line bg-paper p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                      <button
                        type="button"
                        onClick={() => onOpenPrompt(item)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="text-xs font-medium tracking-wide text-ember">
                          Private · {categoryById(item.category).label} · {item.tool}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.plain}</p>
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyPrivate(item)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink"
                        >
                          {copiedId === item.id ? (
                            <Check className="size-4" aria-hidden />
                          ) : (
                            <Copy className="size-4" aria-hidden />
                          )}
                          {copiedId === item.id ? "Copied" : "Copy"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(item)}
                          aria-label={`Edit ${item.title}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card text-ink"
                        >
                          <Pencil className="size-4" aria-hidden />
                        </button>
                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeletePrompt(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="min-h-11 rounded-full bg-ink px-3.5 text-xs font-medium text-ember-ink"
                            >
                              Confirm delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-11 rounded-full border border-line bg-card px-3 text-xs font-medium text-ink"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label={`Delete ${item.title}`}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card text-muted hover:text-ember"
                          >
                            <Trash2 className="size-4" aria-hidden />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {editing ? (
        <PrivatePromptEditorSheet
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSave={async (item) => {
            await onSavePrompt(item);
            setEditing(null);
          }}
        />
      ) : null}

      {importOpen ? (
        <ImportVaultSheet
          canMerge={unlocked}
          hasExistingVault={hasVault}
          onClose={() => setImportOpen(false)}
          onImport={async (items, mode, importPassphrase) => {
            await onImportVault(items, mode, importPassphrase);
            setImportOpen(false);
            setStatusNote(
              mode === "merge"
                ? `Merged ${items.length} private prompt${items.length === 1 ? "" : "s"}.`
                : `Imported ${items.length} private prompt${items.length === 1 ? "" : "s"}.`,
            );
          }}
        />
      ) : null}
    </section>
  );
}

function PrivatePromptEditorSheet({
  initial,
  onClose,
  onSave,
}: {
  initial: PromptItem | null;
  onClose: () => void;
  onSave: (item: PromptItem) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [plain, setPlain] = useState(initial?.plain ?? "");
  const [tool, setTool] = useState(initial?.tool ?? "Grok Bot");
  const [category, setCategory] = useState<CategoryId>(initial?.category ?? "grokbot");
  const [body, setBody] = useState(initial?.body ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Add a title and the prompt text.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave({
        id: initial?.id ?? `private-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: title.trim(),
        plain: plain.trim() || "Private prompt stored only in this browser.",
        tool: tool.trim() || "Any",
        category,
        steps: initial?.steps ?? [
          "Fill any words in [brackets].",
          "Check the live preview.",
          "Press Copy and paste it into the tool.",
        ],
        body: body.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not encrypt and save.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Sheet title={initial ? "Edit private prompt" : "Add private prompt"} onClose={onClose}>
      <h2 className="font-display text-3xl font-semibold">
        {initial ? "Edit private prompt" : "Add private prompt"}
      </h2>
      <p className="mt-2 text-sm text-muted">
        Encrypted in this browser with your passphrase. Never included in share links or exports to
        Git.
      </p>
      <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium">
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Weekly client report"
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal placeholder:text-muted focus:border-ember"
          />
        </label>
        <label className="block text-sm font-medium">
          What it is for, in one sentence
          <input
            value={plain}
            onChange={(event) => setPlain(event.target.value)}
            placeholder="Short summary for my own use."
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal placeholder:text-muted focus:border-ember"
          />
        </label>
        <label className="block text-sm font-medium">
          Where to paste it
          <input
            value={tool}
            onChange={(event) => setTool(event.target.value)}
            className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal focus:border-ember"
          />
        </label>
        <label className="block text-sm font-medium">
          Category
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
            placeholder="Write the prompt. Put blanks inside [BRACKETS]."
            className="mt-1 w-full rounded-2xl border border-line bg-card px-3 py-3 font-sans text-base font-normal leading-relaxed placeholder:text-muted focus:border-ember"
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm font-medium text-ember">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={saving}
          className="min-h-14 rounded-full bg-ember text-base font-medium text-ember-ink disabled:opacity-50"
        >
          {saving ? "Encrypting..." : initial ? "Save changes" : "Save private prompt"}
        </button>
      </form>
    </Sheet>
  );
}

function ImportVaultSheet({
  canMerge,
  hasExistingVault,
  onClose,
  onImport,
}: {
  canMerge: boolean;
  hasExistingVault: boolean;
  onClose: () => void;
  onImport: (
    items: PromptItem[],
    mode: "merge" | "replace",
    importPassphrase: string,
  ) => Promise<void>;
}) {
  const idPrefix = useId();
  const [step, setStep] = useState<ImportStep>({ stage: "pick" });
  const [filePass, setFilePass] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    setError("");
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      if (!isEncryptedVaultEnvelope(parsed)) {
        setError("That file is not a valid Prompt Shelf encrypted backup.");
        return;
      }
      setFilePass("");
      setStep({ stage: "decrypt", fileName: file.name, envelope: parsed });
    } catch {
      setError("Could not read that file. Choose a prompt-shelf-private.json export.");
    }
  }

  async function handleDecrypt(event: React.FormEvent) {
    event.preventDefault();
    if (step.stage !== "decrypt") return;
    setError("");
    if (!filePass) {
      setError("Enter the passphrase for this backup file.");
      return;
    }
    setBusy(true);
    try {
      const items = await decryptPrivatePrompts(step.envelope, filePass);
      setStep({
        stage: "mode",
        fileName: step.fileName,
        passphrase: filePass,
        imported: items,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wrong passphrase for this file.");
    } finally {
      setBusy(false);
    }
  }

  async function handleApply(mode: "merge" | "replace") {
    if (step.stage !== "mode") return;
    setBusy(true);
    setError("");
    try {
      await onImport(step.imported, mode, step.passphrase);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not finish import.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Sheet title="Import private prompts" onClose={onClose}>
      <h2 className="font-display text-3xl font-semibold">Import encrypted backup</h2>
      <p className="mt-2 text-sm text-muted">
        Choose a <code className="rounded bg-card px-1 py-0.5">prompt-shelf-private.json</code>{" "}
        file and enter the passphrase used when it was exported.
      </p>

      {step.stage === "pick" ? (
        <div className="mt-5">
          <label htmlFor={`${idPrefix}-file`} className="block text-sm font-medium">
            Encrypted backup file
          </label>
          <input
            id={`${idPrefix}-file`}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="mt-2 block min-h-12 w-full rounded-2xl border border-line bg-card p-3 text-sm file:mr-3 file:min-h-10 file:rounded-full file:border-0 file:bg-ember file:px-4 file:text-sm file:font-medium file:text-ember-ink"
          />
        </div>
      ) : null}

      {step.stage === "decrypt" ? (
        <form onSubmit={handleDecrypt} className="mt-5 flex flex-col gap-4">
          <p className="text-sm text-ink">
            File selected: <strong>{step.fileName}</strong>
          </p>
          <label className="block text-sm font-medium">
            Backup file passphrase
            <input
              type="password"
              autoComplete="off"
              value={filePass}
              onChange={(event) => setFilePass(event.target.value)}
              placeholder="Enter passphrase for this file"
              className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal placeholder:text-muted focus:border-ember"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={busy}
              className="min-h-12 rounded-full bg-ember px-5 text-sm font-medium text-ember-ink disabled:opacity-50"
            >
              {busy ? "Decrypting..." : "Decrypt file"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep({ stage: "pick" });
                setError("");
              }}
              className="min-h-12 rounded-full border border-line bg-card px-4 text-sm font-medium text-ink"
            >
              Pick another file
            </button>
          </div>
        </form>
      ) : null}

      {step.stage === "mode" ? (
        <div className="mt-5 flex flex-col gap-4">
          <p className="rounded-2xl border border-line bg-card px-4 py-3 text-sm text-ink">
            Decrypted <strong>{step.imported.length}</strong> private prompt
            {step.imported.length === 1 ? "" : "s"} from <strong>{step.fileName}</strong>.
          </p>

          {!canMerge && hasExistingVault ? (
            <p className="text-sm text-muted">
              Unlock your current vault first if you want to merge. You can still replace your
              existing browser vault below.
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {canMerge ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => handleApply("merge")}
                className="min-h-12 flex-1 rounded-full bg-ember px-5 text-sm font-medium text-ember-ink disabled:opacity-50"
              >
                {busy ? "Saving..." : "Merge with current"}
              </button>
            ) : null}
            <button
              type="button"
              disabled={busy}
              onClick={() => handleApply("replace")}
              className={`min-h-12 flex-1 rounded-full px-5 text-sm font-medium disabled:opacity-50 ${
                canMerge
                  ? "border border-line bg-card text-ink"
                  : "bg-ember text-ember-ink"
              }`}
            >
              {busy
                ? "Saving..."
                : hasExistingVault
                  ? "Replace current vault"
                  : "Import into vault"}
            </button>
          </div>
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-ember">
          {error}
        </p>
      ) : null}
    </Sheet>
  );
}
