"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveProductAction } from "@/backend/actions";
import { FABRICS, SIZES } from "@/backend/map";
import type { CatalogProduct, Category } from "@/backend/types";
import { ImageUploadField } from "@/components/image-upload-field";
import { fabricMeta, sizeMeta } from "@/lib/catalog";
import type { Colorway, FabricId, PatternId, SizeId } from "@/lib/types";

const PATTERNS: PatternId[] = [
  "weave",
  "sheen",
  "linen",
  "smooth",
  "flannel",
  "stars",
  "stripe",
  "floral",
  "ikat",
  "check",
  "dots",
  "paisley",
];

const DEFAULT_COLOR: Colorway = {
  id: "ivory",
  name: "Ivory",
  hex: "#e7dcc8",
  pattern: "weave",
};

export function ProductEditor({
  categories,
  product,
  defaultCategoryId,
}: {
  categories: Category[];
  product?: CatalogProduct | null;
  defaultCategoryId?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [categoryId, setCategoryId] = useState(
    product?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? "",
  );
  const [fabric, setFabric] = useState<FabricId>(product?.fabric ?? "cotton");
  const [tag, setTag] = useState(product?.tag ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [compareAt, setCompareAt] = useState(product?.compareAt ? String(product.compareAt) : "");
  const [stock, setStock] = useState(
    product?.stock !== undefined ? String(product.stock) : "10",
  );
  const [images, setImages] = useState(
    product?.images?.length ? product.images : product?.image ? [product.image] : ["", ""],
  );
  const [summary, setSummary] = useState(product?.summary ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [includes, setIncludes] = useState(
    product?.includes ?? "1 flat bedsheet and 2 pillow covers",
  );
  const [features, setFeatures] = useState((product?.features ?? []).join("\n"));
  const [colors, setColors] = useState<Colorway[]>(
    product?.colors?.length ? product.colors : [DEFAULT_COLOR],
  );
  const [sizes, setSizes] = useState<SizeId[]>(
    product?.sizes?.length ? product.sizes : ["single", "double", "king"],
  );
  const [sizeDetail, setSizeDetail] = useState(product?.sizeDetail ?? "");
  const [care, setCare] = useState(product?.care ?? "");
  const [published, setPublished] = useState(product?.published ?? true);

  const preview = images.find(Boolean) ?? "";
  const mains = useMemo(
    () => categories.filter((item) => item.parentId === null),
    [categories],
  );

  function setImageAt(index: number, value: string) {
    setImages((current) => {
      const next = [...current];
      while (next.length <= index) next.push("");
      next[index] = value;
      return next;
    });
  }

  function setColorAt(index: number, patch: Partial<Colorway>) {
    setColors((current) =>
      current.map((color, i) => {
        if (i !== index) return color;
        const nameValue = patch.name ?? color.name;
        return {
          ...color,
          ...patch,
          id: nameValue.toLowerCase().replace(/[^a-z0-9]+/g, "-") || color.id,
        };
      }),
    );
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await saveProductAction(product?.id ?? null, {
      name,
      slug,
      categoryId,
      fabric,
      tag,
      price: Number(price),
      compareAt: compareAt ? Number(compareAt) : 0,
      stock: stock === "" ? 0 : Math.max(0, Math.floor(Number(stock) || 0)),
      image: images.find(Boolean) ?? "",
      images: images.map((src) => src.trim()).filter(Boolean),
      summary,
      description,
      includes,
      features: features.split("\n").map((line) => line.trim()).filter(Boolean),
      colors,
      sizes,
      sizeDetail,
      care,
      published,
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form className="admin-pdp" onSubmit={onSubmit}>
      {error ? <p className="admin-error">{error}</p> : null}

      <section className="admin-card admin-pdp-details">
        <h2>Product details</h2>
        <div className="admin-pdp-grid">
          <label>
            Fabric
            <select value={fabric} onChange={(event) => setFabric(event.target.value as FabricId)}>
              {FABRICS.map((id) => (
                <option key={id} value={id}>
                  {fabricMeta[id].label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Category
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              required
            >
              {mains.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Product name
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <label>
            Slug / URL
            <input
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              placeholder="cotton-percale"
            />
          </label>

          <label>
            Tag
            <input
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              placeholder="Bestseller"
            />
          </label>
          <label>
            Includes
            <input
              value={includes}
              onChange={(event) => setIncludes(event.target.value)}
              placeholder="1 flat bedsheet and 2 pillow covers"
            />
          </label>

          <label className="full">
            Short summary (under the title)
            <textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={3} />
          </label>

          <label>
            Selling price
            <input
              type="number"
              min="0"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </label>
          <label>
            Compare at
            <input
              type="number"
              min="0"
              value={compareAt}
              onChange={(event) => setCompareAt(event.target.value)}
            />
          </label>
          <label className="full">
            Stock quantity (set 0 for Out of stock · Coming soon)
            <input
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              placeholder="10"
            />
          </label>

          <div className="full admin-pdp-sizes">
            <p className="admin-pdp-sizes__label">Sizes on the product page</p>
            <div className="admin-size-chips">
              {SIZES.map((size) => {
                const active = sizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    className={active ? "admin-size-chip is-on" : "admin-size-chip"}
                    aria-pressed={active}
                    onClick={() => {
                      setSizes((current) =>
                        active
                          ? current.filter((item) => item !== size)
                          : [...current, size],
                      );
                    }}
                  >
                    <strong>{sizeMeta[size].label}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="full">
            Size note
            <input
              value={sizeDetail}
              onChange={(event) => setSizeDetail(event.target.value)}
              placeholder="Sheet about 108 × 108 in"
            />
          </label>

          <fieldset className="full admin-pdp-colours">
            <legend>Colours</legend>
            <div className="admin-color-list">
              {colors.map((color, index) => (
                <div key={`${color.id}-${index}`} className="admin-color-row">
                  <span className="admin-color-swatch" style={{ background: color.hex }} />
                  <input
                    value={color.name}
                    onChange={(event) => setColorAt(index, { name: event.target.value })}
                    placeholder="Ivory"
                    aria-label="Colour name"
                  />
                  <input
                    value={color.hex}
                    onChange={(event) => setColorAt(index, { hex: event.target.value })}
                    placeholder="#e7dcc8"
                    aria-label="Hex"
                  />
                  <select
                    value={color.pattern}
                    onChange={(event) =>
                      setColorAt(index, { pattern: event.target.value as PatternId })
                    }
                    aria-label="Pattern"
                  >
                    {PATTERNS.map((pattern) => (
                      <option key={pattern} value={pattern}>
                        {pattern}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => setColors((current) => current.filter((_, i) => i !== index))}
                    disabled={colors.length === 1}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="admin-link-gold"
              onClick={() => setColors((current) => [...current, { ...DEFAULT_COLOR }])}
            >
              + Add colour
            </button>
          </fieldset>
        </div>
      </section>

      <section className="admin-card">
        <h2>About this cloth</h2>
        <div className="admin-pdp-grid">
          <label className="full admin-stack">
            Description
            <textarea
              rows={5}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <label className="admin-stack">
            Features (one per line)
            <textarea rows={5} value={features} onChange={(event) => setFeatures(event.target.value)} />
          </label>
          <label className="admin-stack">
            Care
            <textarea rows={5} value={care} onChange={(event) => setCare(event.target.value)} />
          </label>
          <label className="full admin-check">
            <input
              type="checkbox"
              checked={published}
              onChange={(event) => setPublished(event.target.checked)}
            />
            Published on the shop
          </label>
        </div>
      </section>

      <section className="admin-card admin-pdp-media">
        <div className="admin-pdp-media__head">
          <div>
            <h2>Product images</h2>
            <p className="admin-lead">
              Gallery photos for the product page slider. Free plan: images compress to max 50 KB,
              stored in Supabase Storage bucket <code>catalog</code>.
            </p>
          </div>
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="admin-pdp-media__preview" src={preview} alt="" />
          ) : (
            <div className="admin-pdp-media__preview is-empty">No preview yet</div>
          )}
        </div>
        <div className="admin-pdp-media__grid">
          {(
            [
              ["Room view 1", "/collections/bedsheets.jpg"],
              ["Room view 2", "/collections/satin.jpg"],
              ["Extra view 3", "/collections/dohars.jpg"],
              ["Extra view 4", "/collections/bedcovers.jpg"],
              ["Extra view 5", "/collections/pillows.jpg"],
              ["Extra view 6", "/collections/comforters.jpg"],
            ] as const
          ).map(([label, placeholder], index) => (
            <ImageUploadField
              key={label}
              label={label}
              value={images[index] ?? ""}
              folder="products"
              placeholder={placeholder}
              onChange={(url) => setImageAt(index, url)}
            />
          ))}
        </div>
      </section>

      <div className="admin-actions">
        <button type="submit" disabled={busy}>
          {busy ? "Saving…" : product ? "Update product page" : "Create product"}
        </button>
        <Link className="admin-btn-ghost" href="/admin/products">
          Back to list
        </Link>
        {product ? (
          <Link className="admin-btn-ghost" href={`/product/${product.id}`} target="_blank">
            View shop page
          </Link>
        ) : null}
      </div>
    </form>
  );
}
