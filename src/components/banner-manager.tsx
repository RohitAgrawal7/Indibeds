"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteBannerAction,
  reorderBannersAction,
  saveBannerAction,
  savePageBannerAction,
  toggleBannerPublishedAction,
} from "@/backend/actions";
import type { HomeBanner, PageBanner, PageBannerKey } from "@/backend/banners";
import { ImageUploadField } from "@/components/image-upload-field";

const HOME_BANNER_SIZE = "1920 × 1080 px";
const PAGE_BANNER_SIZE = "1920 × 810 px";

const emptyForm = {
  eyebrow: "Indibeds",
  title: "",
  line: "",
  ctaLabel: "Shop now",
  ctaHref: "/solid-bedsheets",
  image: "",
  imageAlt: "",
  sortOrder: "1",
  published: true,
};

export function BannerManager({
  banners,
  pageBanners = [],
}: {
  banners: HomeBanner[];
  pageBanners?: PageBanner[];
}) {
  const router = useRouter();
  const [editingPage, setEditingPage] = useState<PageBanner | null>(null);
  const [pageForm, setPageForm] = useState({
    eyebrow: "",
    title: "",
    lede: "",
    image: "",
    imageAlt: "",
  });
  const [pageBusy, setPageBusy] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);

  function startEditPage(banner: PageBanner) {
    setEditingPage(banner);
    setPageForm({
      eyebrow: banner.eyebrow,
      title: banner.title,
      lede: banner.lede,
      image: banner.image,
      imageAlt: banner.imageAlt,
    });
    setPageError(null);
  }

  async function onSubmitPage(event: FormEvent) {
    event.preventDefault();
    if (!editingPage) return;
    setPageBusy(true);
    setPageError(null);
    const result = await savePageBannerAction(editingPage.key as PageBannerKey, pageForm);
    setPageBusy(false);
    if (!result.ok) {
      setPageError(result.error);
      return;
    }
    setEditingPage(null);
    router.refresh();
  }
  const ordered = useMemo(
    () => [...banners].sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title)),
    [banners],
  );
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  function startCreate() {
    setEditing(null);
    setForm({ ...emptyForm, sortOrder: String(ordered.length + 1) });
    setError(null);
    setOpen(true);
  }

  function startEdit(banner: HomeBanner) {
    setEditing(banner.id);
    setForm({
      eyebrow: banner.eyebrow || "Indibeds",
      title: banner.title,
      line: banner.line,
      ctaLabel: banner.ctaLabel,
      ctaHref: banner.ctaHref,
      image: banner.image,
      imageAlt: banner.imageAlt,
      sortOrder: String(banner.sortOrder),
      published: banner.published,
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
    const result = await saveBannerAction(editing, {
      eyebrow: form.eyebrow,
      title: form.title,
      line: form.line,
      ctaLabel: form.ctaLabel,
      ctaHref: form.ctaHref,
      image: form.image,
      imageAlt: form.imageAlt || form.title,
      sortOrder: Number(form.sortOrder) || ordered.length + 1,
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

  async function togglePublished(banner: HomeBanner) {
    setTogglingId(banner.id);
    setError(null);
    const result = await toggleBannerPublishedAction(banner.id, !banner.published);
    setTogglingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function move(id: string, direction: -1 | 1) {
    const ids = ordered.map((item) => item.id);
    const index = ids.indexOf(id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= ids.length) return;
    const list = [...ids];
    const [item] = list.splice(index, 1);
    list.splice(next, 0, item);
    const result = await reorderBannersAction(list);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this homepage banner?")) return;
    const result = await deleteBannerAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    if (editing === id) reset();
    router.refresh();
  }

  return (
    <>
      <section className="admin-card admin-banner-guide">
        <h2>Banner image size guide</h2>
        <div className="admin-banner-guide__grid">
          <div>
            <strong>Homepage carousel · {HOME_BANNER_SIZE}</strong>
            <p>
              Landscape 16:9 artwork. Displayed full width with a viewport-based height, up to
              920 px on desktop and 760 px on mobile. The same image is cover-cropped on phones,
              so keep the main subject and any baked-in text near the centre.
            </p>
          </div>
          <div>
            <strong>Page hero · {PAGE_BANNER_SIZE}</strong>
            <p>
              Wide artwork for Wedding Special, The 1500 Store, New Arrivals, FOMO Sale, and About
              Us. Displayed full width at about 380–540 px tall and cover-cropped to fit each
              screen. Keep important details away from the edges.
            </p>
          </div>
        </div>
        <p className="admin-upload-note">
          Image uploads are compressed to a maximum 1280 px on the longest edge and 50 KB. The
          recommended sizes above describe the artwork ratio; compression preserves that ratio.
        </p>
      </section>

      <div className="admin-toolbar">
        <button className="admin-btn-gold" type="button" onClick={startCreate}>
          + Add homepage banner
        </button>
      </div>

      {open ? (
        <section className="admin-card">
          <h2>{editing ? "Edit homepage banner" : "Add homepage banner"}</h2>
          <p className="admin-lead">
            Upload a hero banner image and set the title, subtitle, and button link shown at the top
            of the homepage.
          </p>
          {error ? <p className="admin-error">{error}</p> : null}
          <form className="admin-form" onSubmit={onSubmit}>
            <label>
              Banner name / title
              <input
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                placeholder="Wedding Special"
                required
              />
            </label>
            <label>
              Eyebrow label
              <input
                value={form.eyebrow}
                onChange={(event) => setForm((prev) => ({ ...prev, eyebrow: event.target.value }))}
                placeholder="Indibeds"
              />
            </label>
            <label className="full">
              Subtitle / description
              <textarea
                value={form.line}
                onChange={(event) => setForm((prev) => ({ ...prev, line: event.target.value }))}
                placeholder="Royal ceremony rooms — every piece listed for the bridal bed."
              />
            </label>
            <label>
              Button text
              <input
                value={form.ctaLabel}
                onChange={(event) => setForm((prev) => ({ ...prev, ctaLabel: event.target.value }))}
                placeholder="Shop wedding"
              />
            </label>
            <label>
              Button link
              <input
                value={form.ctaHref}
                onChange={(event) => setForm((prev) => ({ ...prev, ctaHref: event.target.value }))}
                placeholder="/wedding-specials"
              />
            </label>
            <label>
              Sequence
              <input
                type="number"
                min="1"
                value={form.sortOrder}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, sortOrder: event.target.value }))
                }
              />
            </label>
            <label>
              Image alt text
              <input
                value={form.imageAlt}
                onChange={(event) => setForm((prev) => ({ ...prev, imageAlt: event.target.value }))}
                placeholder="Royal wedding bedroom with ivory and gold bedding"
              />
            </label>
            <p className="admin-upload-note full">
              Free plan: images compress to max 50 KB, stored in Supabase Storage bucket{" "}
              <code>catalog</code>.
            </p>
            <div className="full">
              <p className="admin-upload-note">
                Recommended artwork: <strong>{HOME_BANNER_SIZE}</strong> (16:9). Used for the
                full-width homepage carousel; the image is cropped to cover on mobile.
              </p>
              <ImageUploadField
                label="Banner image"
                value={form.image}
                folder="banners"
                placeholder="/banners/hero-wedding-royal.jpg"
                onChange={(image) => setForm((prev) => ({ ...prev, image }))}
              />
            </div>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, published: event.target.checked }))
                }
              />
              Active on homepage
            </label>
            <div className="admin-actions">
              <button type="submit" disabled={busy}>
                {busy ? "Saving…" : editing ? "Update banner" : "Create banner"}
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
        <h2>Homepage hero banners</h2>
        <p className="admin-lead">
          Active banners rotate on the homepage hero carousel in this order. Toggle Deactive to hide
          a slide without deleting it.
        </p>
        {ordered.length === 0 ? <p className="admin-empty">No banners yet.</p> : null}
        <ol className="admin-seq">
          {ordered.map((banner, index) => (
            <li
              key={banner.id}
              className={`admin-seq-item${banner.published ? "" : " is-inactive"}`}
            >
              <em>{String(index + 1).padStart(2, "0")}</em>
              {banner.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={banner.image} alt="" />
              ) : (
                <span className="admin-cat-ph" />
              )}
              <div>
                <strong>{banner.title}</strong>
                <small>
                  {banner.line || "No subtitle"} · {banner.ctaLabel} ({banner.ctaHref})
                  {banner.published ? " · visible on homepage" : " · hidden"} · Image {HOME_BANNER_SIZE}
                </small>
              </div>
              <div className="admin-seq-tools">
                <button
                  type="button"
                  role="switch"
                  aria-checked={banner.published}
                  className={`admin-toggle${banner.published ? " is-active" : ""}`}
                  disabled={togglingId === banner.id}
                  onClick={() => togglePublished(banner)}
                >
                  <span className="admin-toggle-track" aria-hidden="true">
                    <span className="admin-toggle-knob" />
                  </span>
                  <span>
                    {togglingId === banner.id
                      ? "Saving…"
                      : banner.published
                        ? "Active"
                        : "Deactive"}
                  </span>
                </button>
                <button type="button" disabled={index === 0} onClick={() => move(banner.id, -1)}>
                  Up
                </button>
                <button
                  type="button"
                  disabled={index === ordered.length - 1}
                  onClick={() => move(banner.id, 1)}
                >
                  Down
                </button>
                <button type="button" onClick={() => startEdit(banner)}>
                  Edit
                </button>
                <button className="is-danger" type="button" onClick={() => remove(banner.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="admin-panel">
        <h2>Page banners</h2>
        <p className="admin-lead">
          Upload and edit the top hero banner for Wedding Special, The 1500 Store, New Arrivals,
          FOMO Sale, and About Us. Each page uses the same wide hero image dimensions.
        </p>

        {editingPage ? (
          <div className="admin-card" style={{ marginBottom: 20 }}>
            <h2>Edit {editingPage.label} banner</h2>
            {pageError ? <p className="admin-error">{pageError}</p> : null}
            <form className="admin-form" onSubmit={onSubmitPage}>
              <label>
                Title
                <input
                  value={pageForm.title}
                  onChange={(event) =>
                    setPageForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  required
                />
              </label>
              <label>
                Eyebrow
                <input
                  value={pageForm.eyebrow}
                  onChange={(event) =>
                    setPageForm((prev) => ({ ...prev, eyebrow: event.target.value }))
                  }
                />
              </label>
              <label className="full">
                Subtitle / description
                <textarea
                  value={pageForm.lede}
                  onChange={(event) =>
                    setPageForm((prev) => ({ ...prev, lede: event.target.value }))
                  }
                />
              </label>
              <label className="full">
                Image alt text
                <input
                  value={pageForm.imageAlt}
                  onChange={(event) =>
                    setPageForm((prev) => ({ ...prev, imageAlt: event.target.value }))
                  }
                />
              </label>
              <div className="full">
                <p className="admin-upload-note">
                  Recommended artwork: <strong>{PAGE_BANNER_SIZE}</strong> (about 2.37:1). Used
                  for the {editingPage.label} page hero, displayed about 380–540 px tall and
                  cover-cropped on mobile.
                </p>
                <ImageUploadField
                  label="Banner image"
                  value={pageForm.image}
                  folder="banners"
                  placeholder="/banners/hero-wedding-royal.jpg"
                  onChange={(image) => setPageForm((prev) => ({ ...prev, image }))}
                />
              </div>
              <div className="admin-actions">
                <button type="submit" disabled={pageBusy}>
                  {pageBusy ? "Saving…" : "Update page banner"}
                </button>
                <button
                  className="ghost"
                  type="button"
                  onClick={() => setEditingPage(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <ol className="admin-seq">
          {pageBanners.map((banner, index) => (
            <li key={banner.key} className="admin-seq-item">
              <em>{String(index + 1).padStart(2, "0")}</em>
              {banner.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={banner.image} alt="" />
              ) : (
                <span className="admin-cat-ph" />
              )}
              <div>
                <strong>{banner.label}</strong>
                <small>
                  {banner.title} · {banner.href} · Image {PAGE_BANNER_SIZE}
                </small>
              </div>
              <div className="admin-seq-tools">
                <a href={banner.href} target="_blank" rel="noreferrer">
                  View
                </a>
                <button type="button" onClick={() => startEditPage(banner)}>
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
