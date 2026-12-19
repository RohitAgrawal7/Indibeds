"use client";

import { useRef, useState } from "react";
import {
  compressImageToLimit,
  formatBytes,
  MAX_IMAGE_BYTES,
} from "@/lib/image-compress";

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = "products",
  placeholder = "Paste path or URL",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: "products" | "categories" | "banners";
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File | null) {
    if (!file) return;
    setBusy(true);
    setError(null);
    setNote(null);

    try {
      const compressed = await compressImageToLimit(file);
      setNote(
        `Compressed to ${formatBytes(compressed.size)} (max ${formatBytes(MAX_IMAGE_BYTES)})`,
      );

      const body = new FormData();
      body.set("file", compressed);
      body.set("folder", folder);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body,
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        url?: string;
        bytes?: number;
      } | null;

      if (!response.ok || !payload?.url) {
        throw new Error(payload?.error ?? "Upload failed.");
      }

      onChange(payload.url);
      setNote(`Saved ${formatBytes(payload.bytes ?? compressed.size)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="admin-upload">
      <span className="admin-upload__label">{label}</span>
      <div className={value ? "admin-upload__preview-wrap" : "admin-upload__preview-wrap is-empty"}>
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-upload__preview" src={value} alt="" />
        ) : (
          <span>No image</span>
        )}
      </div>
      <input
        type="text"
        className="admin-upload__path"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <div className="admin-upload__row">
        <input
          ref={inputRef}
          className="admin-upload__file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          disabled={busy}
          onChange={(event) => void onFile(event.target.files?.[0] ?? null)}
        />
        <button
          type="button"
          className="admin-btn-ghost"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "Uploading…" : "Add image"}
        </button>
        {value ? (
          <button
            type="button"
            className="admin-btn-ghost"
            disabled={busy}
            onClick={() => {
              onChange("");
              setNote(null);
              setError(null);
            }}
          >
            Clear
          </button>
        ) : null}
      </div>
      {note ? <small className="admin-upload__note">{note}</small> : null}
      {error ? <small className="admin-error">{error}</small> : null}
    </div>
  );
}
