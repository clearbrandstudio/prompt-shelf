import type { CategoryId, PromptItem } from "../data/catalog";

export const PRIVATE_VAULT_STORAGE_KEY = "prompt-shelf-private-vault";
export const PRIVATE_VAULT_FORMAT = "prompt-shelf-private-v1";
export const PBKDF2_ITERATIONS = 310_000;
export const SALT_BYTES = 16;
export const IV_BYTES = 12;
export const AUTO_LOCK_MS = 15 * 60 * 1000;

export type EncryptedVaultEnvelope = {
  format: typeof PRIVATE_VAULT_FORMAT;
  salt: string;
  iv: string;
  iterations: number;
  ciphertext: string;
};

export class VaultError extends Error {
  code: "UNAVAILABLE" | "INVALID_FILE" | "WRONG_PASSPHRASE";

  constructor(code: "UNAVAILABLE" | "INVALID_FILE" | "WRONG_PASSPHRASE", message: string) {
    super(message);
    this.name = "VaultError";
    this.code = code;
  }
}

const VALID_CATEGORIES = new Set<CategoryId>([
  "grokbot",
  "antigravity",
  "seo",
  "social",
  "vibe",
  "image",
  "video",
  "web3d",
]);

export function isWebCryptoAvailable(): boolean {
  return typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.subtle !== "undefined";
}

function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(new ArrayBuffer(length));
  globalThis.crypto.getRandomValues(bytes);
  return bytes;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    const slice = bytes.subarray(i, i + chunk);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function deriveAesKey(
  passphrase: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
): Promise<CryptoKey> {
  if (!isWebCryptoAvailable()) {
    throw new VaultError(
      "UNAVAILABLE",
      "Browser encryption is unavailable in this context. Open the site over HTTPS or localhost.",
    );
  }

  const encoder = new TextEncoder();
  const rawPassphrase = encoder.encode(passphrase);
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    "raw",
    rawPassphrase,
    { name: "PBKDF2" },
    false,
    ["deriveKey"],
  );

  return globalThis.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt", "decrypt"],
  );
}

export function isValidPrivatePrompt(value: unknown): value is PromptItem {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<PromptItem>;
  return (
    typeof v.id === "string" &&
    v.id.trim().length > 0 &&
    typeof v.title === "string" &&
    typeof v.plain === "string" &&
    typeof v.tool === "string" &&
    typeof v.body === "string" &&
    typeof v.category === "string" &&
    VALID_CATEGORIES.has(v.category as CategoryId) &&
    Array.isArray(v.steps) &&
    v.steps.length === 3 &&
    v.steps.every((s) => typeof s === "string")
  );
}

export function isEncryptedVaultEnvelope(value: unknown): value is EncryptedVaultEnvelope {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const v = value as Partial<EncryptedVaultEnvelope>;
  return (
    v.format === PRIVATE_VAULT_FORMAT &&
    typeof v.salt === "string" &&
    v.salt.length > 0 &&
    typeof v.iv === "string" &&
    v.iv.length > 0 &&
    typeof v.ciphertext === "string" &&
    v.ciphertext.length > 0 &&
    typeof v.iterations === "number" &&
    Number.isInteger(v.iterations) &&
    v.iterations >= PBKDF2_ITERATIONS
  );
}

export async function encryptPrivatePrompts(
  items: PromptItem[],
  passphrase: string,
): Promise<EncryptedVaultEnvelope> {
  const salt = randomBytes(SALT_BYTES);
  const iv = randomBytes(IV_BYTES);
  const key = await deriveAesKey(passphrase, salt, PBKDF2_ITERATIONS);
  const encoded = new TextEncoder().encode(JSON.stringify({ prompts: items }));

  const encryptedBuffer = await globalThis.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    encoded,
  );

  return {
    format: PRIVATE_VAULT_FORMAT,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    iterations: PBKDF2_ITERATIONS,
    ciphertext: bytesToBase64(new Uint8Array(encryptedBuffer)),
  };
}

export async function decryptPrivatePrompts(
  envelope: EncryptedVaultEnvelope,
  passphrase: string,
): Promise<PromptItem[]> {
  if (!isEncryptedVaultEnvelope(envelope)) {
    throw new VaultError("INVALID_FILE", "This file is not a valid encrypted Prompt Shelf backup.");
  }

  let salt: Uint8Array<ArrayBuffer>;
  let iv: Uint8Array<ArrayBuffer>;
  let ciphertext: Uint8Array<ArrayBuffer>;
  try {
    salt = base64ToBytes(envelope.salt);
    iv = base64ToBytes(envelope.iv);
    ciphertext = base64ToBytes(envelope.ciphertext);
  } catch {
    throw new VaultError("INVALID_FILE", "The encrypted vault data is damaged.");
  }

  if (salt.byteLength !== SALT_BYTES || iv.byteLength !== IV_BYTES || ciphertext.byteLength === 0) {
    throw new VaultError("INVALID_FILE", "The encrypted vault header is invalid.");
  }

  const key = await deriveAesKey(passphrase, salt, envelope.iterations);
  let decryptedBuffer: ArrayBuffer;
  try {
    decryptedBuffer = await globalThis.crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv,
      },
      key,
      ciphertext,
    );
  } catch {
    throw new VaultError("WRONG_PASSPHRASE", "Wrong passphrase. Try again.");
  }

  try {
    const json = new TextDecoder().decode(decryptedBuffer);
    const parsed = JSON.parse(json) as { prompts?: unknown };
    if (!parsed || !Array.isArray(parsed.prompts)) {
      throw new Error("Missing prompts array");
    }
    return parsed.prompts.filter(isValidPrivatePrompt);
  } catch {
    throw new VaultError("INVALID_FILE", "The decrypted vault format could not be read.");
  }
}

export function loadStoredVault(): EncryptedVaultEnvelope | null {
  try {
    const raw = localStorage.getItem(PRIVATE_VAULT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return isEncryptedVaultEnvelope(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveStoredVault(envelope: EncryptedVaultEnvelope): void {
  localStorage.setItem(PRIVATE_VAULT_STORAGE_KEY, JSON.stringify(envelope));
}

export function mergePrivatePrompts(existing: PromptItem[], incoming: PromptItem[]): PromptItem[] {
  const byId = new Map<string, PromptItem>();
  for (const item of existing) {
    byId.set(item.id, item);
  }
  for (const item of incoming) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values());
}

export function downloadEncryptedVault(envelope: EncryptedVaultEnvelope): void {
  const payload = JSON.stringify(
    {
      format: envelope.format,
      salt: envelope.salt,
      iv: envelope.iv,
      iterations: envelope.iterations,
      ciphertext: envelope.ciphertext,
    },
    null,
    2,
  );
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "prompt-shelf-private.json";
  link.click();
  URL.revokeObjectURL(url);
}
