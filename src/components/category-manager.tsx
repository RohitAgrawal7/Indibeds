"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteCategoryAction,
  reorderCategoriesAction,
  saveCategoryAction,
  toggleCategoryPublishedAction,
} from "@/backend/actions";
import { categoryHref } from "@/backend/map";
import type { Category, CategoryTreeNode } from "@/backend/types";
import { ImageUploadField } from "@/components/image-upload-field";

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  image: "",
  hoverImage: "",
  eyebrow: "",
  blurb: "",
  lede: "",
  sortOrder: "1",
  published: true,
};

export function CategoryManager({ tree }: { tree: CategoryTreeNode[] }) {
  const router = useRouter();
  const mains = useMemo(
    () => [...tree].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    [tree],
  );
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  function startCreate() {
    setEditing(null);
    setForm({ ...emptyForm, sortOrder: String(mains.length + 1) });
    setError(null);
    setOpen(true);
  }

  function startEdit(category: Category) {
    setEditing(category.id);
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.image,
      hoverImage: category.hoverImage,
      eyebrow: category.eyebrow,
      blurb: category.blurb,
      lede: category.lede,
      sortOrder: String(category.sortOrder),
      published: category.published,
    });
    setError(null);
    setOpen(true);
  }

  function reset() {
    setEditing(null);
    setForm(emptyForm);
    setError(null);
    setOpen(false);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await saveCategoryAction(editing, {
      name: form.name,
      slug: form.slug,
      parentId: null,
      description: form.description,
      image: form.image,
      hoverImage: form.hoverImage,
      eyebrow: form.eyebrow,
      blurb: form.blurb,
      lede: form.lede,
      sortOrder: Number(form.sortOrder) || mains.length + 1,
      published: form.published,
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    reset();
    router.refresh();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this shop category?")) return;
    const result = await deleteCategoryAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    if (editing === id) reset();
    router.refresh();
  }

  async function togglePublished(category: Category) {
    setTogglingId(category.id);
    setError(null);
    const result = await toggleCategoryPublishedAction(category.id, !category.published);
    setTogglingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function move(id: string, direction: -1 | 1) {
    const ids = mains.map((item) => item.id);
    const index = ids.indexOf(id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= ids.length) return;
    const ordered = [...ids];
    const [item] = ordered.splice(index, 1);
    ordered.splice(next, 0, item);
    const result = await reorderCategoriesAction(ordered);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  return (
    <>
      <div className="admin-toolbar">
        <button className="admin-btn-gold" type="button" onClick={startCreate}>
          + Add category
        </button>
      </div>

      {open ? (
        <section className="admin-card">
          <h2>{editing ? "Edit category" : "Add main category"}</h2>
          <p className="admin-lead">
            These are the Shop by product tiles on the homepage. Sequence, images, and copy all
            come from here.
          </p>
          {error ? <p className="admin-error">{error}</p> : null}
          <form className="admin-form" onSubmit={onSubmit}>
            <label>
              Name
              <input
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </label>
            <label>
              Slug
              <input
                value={form.slug}
                onChange={(event) => setForm((prev) => ({ ...prev, slug: event.target.value }))}
                placeholder="solid-bedsheets"
              />
            </label>
            <label>
              Eyebrow
              <input
                value={form.eyebrow}
                onChange={(event) => setForm((prev) => ({ ...prev, eyebrow: event.target.value }))}
                placeholder="Calm grounds"
              />
            </label>
            <label>
              Sequence
              <input
                type="number"
                min="1"
                value={form.sortOrder}
                onChange={(event) => setForm((prev) => ({ ...prev, sortOrder: event.target.value }))}
              />
            </label>
            <label className="full">
              Short line (card kicker)
              <input
                value={form.blurb}
                onChange={(event) => setForm((prev) => ({ ...prev, blurb: event.target.value }))}
                placeholder="Plain colours for everyday beds"
              />
            </label>
            <label className="full">
              Description
              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, description: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Collection lede
              <textarea
                value={form.lede}
                onChange={(event) => setForm((prev) => ({ ...prev, lede: event.target.value }))}
              />
            </label>
            <p className="admin-upload-note full">
              Free plan: images compress to max 50 KB, stored in Supabase Storage bucket{" "}
              <code>catalog</code>.
            </p>
            <ImageUploadField
              label="Image"
              value={form.image}
              folder="categories"
              placeholder="/collections/bedsheets.jpg"
              onChange={(image) => setForm((prev) => ({ ...prev, image }))}
            />
            <ImageUploadField
              label="Hover image"
              value={form.hoverImage}
              folder="categories"
              placeholder="/collections/satin.jpg"
              onChange={(hoverImage) => setForm((prev) => ({ ...prev, hoverImage }))}
            />
            <label className="admin-check">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, published: event.target.checked }))
                }
              />
              Published on the shop
            </label>
            <div className="admin-actions">
              <button type="submit" disabled={busy}>
                {busy ? "Saving…" : editing ? "Update" : "Create"}
              </button>
              <button className="ghost" type="button" onClick={reset}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : error ? (
        <p className="admin-error">{error}</p>
      ) : null}

      <section className="admin-panel">
        <h2>Shop by product</h2>
        <p className="admin-lead">
          Homepage order. Use up and down to change sequence — first five sit on the top row.
        </p>
        {mains.length === 0 ? <p className="admin-empty">No main categories yet.</p> : null}
        <ol className="admin-seq">
          {mains.map((category, index) => (
            <li
              key={category.id}
              className={`admin-seq-item${category.published ? "" : " is-inactive"}`}
            >
              <em>{String(index + 1).padStart(2, "0")}</em>
              {category.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={category.image} alt="" />
              ) : (
                <span className="admin-cat-ph" />
              )}
              <div>
                <strong>{category.name}</strong>
                <small>
                  {category.blurb || category.description || "No short line yet"} · /
                  {category.slug}
                  {category.published ? " · visible on shop" : " · hidden on shop"}
                </small>
              </div>
              <div className="admin-seq-tools">
                <button
                  type="button"
                  role="switch"
                  aria-checked={category.published}
                  className={`admin-toggle${category.published ? " is-active" : ""}`}
                  disabled={togglingId === category.id}
                  onClick={() => togglePublished(category)}
                  title={
                    category.published
                      ? "Active on storefront — click to deactivate"
                      : "Deactivated (hidden) — click to activate"
                  }
                >
                  <span className="admin-toggle-track" aria-hidden="true">
                    <span className="admin-toggle-knob" />
                  </span>
                  <span>
                    {togglingId === category.id
                      ? "Saving…"
                      : category.published
                        ? "Active"
                        : "Deactive"}
                  </span>
                </button>
                <button type="button" disabled={index === 0} onClick={() => move(category.id, -1)}>
                  Up
                </button>
                <button
                  type="button"
                  disabled={index === mains.length - 1}
                  onClick={() => move(category.id, 1)}
                >
                  Down
                </button>
                <a href={categoryHref(category)} target="_blank" rel="noreferrer">
                  View
                </a>
                <button type="button" onClick={() => startEdit(category)}>
                  Edit
                </button>
                <button className="is-danger" type="button" onClick={() => remove(category.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
