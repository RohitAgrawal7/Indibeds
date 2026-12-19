"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  deleteCategoryAction,
  deleteProductAction,
  saveCategoryAction,
  saveProductAction,
  toggleCategoryPublishedAction,
  toggleProductPublishedAction,
} from "@/backend/actions";
import { FABRICS, SIZES } from "@/backend/map";
import type { CatalogProduct, Category, CategoryTreeNode } from "@/backend/types";
import { ImageUploadField } from "@/components/image-upload-field";
import { fabricMeta } from "@/lib/catalog";
import type { Colorway, PatternId, SizeId } from "@/lib/types";

const emptyCategory = {
  name: "",
  slug: "",
  parentId: "",
  description: "",
  image: "",
  hoverImage: "",
  eyebrow: "",
  blurb: "",
  lede: "",
  sortOrder: "1",
  published: true,
};

const emptyProduct = {
  name: "",
  slug: "",
  categoryId: "",
  fabric: "cotton",
  tag: "",
  price: "",
  compareAt: "",
  image: "",
  summary: "",
  description: "",
  includes: "1 flat bedsheet and 2 pillow covers",
  features: "",
  colors: "Ivory|#e7dcc8|weave",
  sizes: "single,double,king",
  sizeDetail: "",
  care: "",
  published: true,
};

function serializeColors(colors: Colorway[]) {
  return colors.map((color) => `${color.name}|${color.hex}|${color.pattern}`).join("\n");
}

function parseColors(value: string): Colorway[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [name, hex, pattern] = line.split("|").map((part) => part.trim());
      return {
        id: (name || `colour-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: name || `Colour ${index + 1}`,
        hex: hex || "#e7dcc8",
        pattern: (pattern as PatternId) || "weave",
      };
    });
}

function rupee(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProductCatalog({
  tree,
  products,
}: {
  tree: CategoryTreeNode[];
  products: CatalogProduct[];
}) {
  const router = useRouter();
  const [panel, setPanel] = useState<"category" | "product" | null>(null);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const parents = useMemo(() => tree.map(({ children: _c, ...parent }) => parent), [tree]);
  const leafCategories = useMemo(() => {
    const children = tree.flatMap((parent) => parent.children);
    return children.length ? children : tree;
  }, [tree]);

  const grouped = useMemo(() => {
    const byId = new Map(leafCategories.map((category) => [category.id, [] as CatalogProduct[]]));
    const leftover: CatalogProduct[] = [];
    for (const product of products) {
      const list = byId.get(product.categoryId);
      if (list) list.push(product);
      else leftover.push(product);
    }
    return { byId, leftover };
  }, [leafCategories, products]);

  function openAddCategory() {
    setEditingCategory(null);
    setCategoryForm({
      ...emptyCategory,
      parentId: "",
      sortOrder: String(leafCategories.length + 1),
    });
    setError(null);
    setPanel("category");
  }

  function openEditCategory(category: Category) {
    setEditingCategory(category.id);
    setCategoryForm({
      name: category.name,
      slug: category.slug,
      parentId: category.parentId ?? "",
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
    setPanel("category");
  }

  function openAddProduct(categoryId = "") {
    setEditingProduct(null);
    setProductForm({
      ...emptyProduct,
      categoryId: categoryId || leafCategories[0]?.id || "",
    });
    setError(null);
    setPanel("product");
  }

  function openEditProduct(product: CatalogProduct) {
    setEditingProduct(product.id);
    setProductForm({
      name: product.name,
      slug: product.slug,
      categoryId: product.categoryId,
      fabric: product.fabric,
      tag: product.tag,
      price: String(product.price),
      compareAt: product.compareAt ? String(product.compareAt) : "",
      image: product.image,
      summary: product.summary,
      description: product.description,
      includes: product.includes,
      features: product.features.join("\n"),
      colors: serializeColors(product.colors),
      sizes: product.sizes.join(","),
      sizeDetail: product.sizeDetail,
      care: product.care,
      published: product.published,
    });
    setError(null);
    setPanel("product");
  }

  function closePanel() {
    setPanel(null);
    setEditingCategory(null);
    setEditingProduct(null);
    setError(null);
  }

  async function onSaveCategory(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await saveCategoryAction(editingCategory, {
      name: categoryForm.name,
      slug: categoryForm.slug,
      parentId: categoryForm.parentId || null,
      description: categoryForm.description,
      image: categoryForm.image,
      hoverImage: categoryForm.hoverImage,
      eyebrow: categoryForm.eyebrow,
      blurb: categoryForm.blurb,
      lede: categoryForm.lede,
      sortOrder: Number(categoryForm.sortOrder) || 1,
      published: categoryForm.published,
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    closePanel();
    router.refresh();
  }

  async function onSaveProduct(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await saveProductAction(editingProduct, {
      name: productForm.name,
      slug: productForm.slug,
      categoryId: productForm.categoryId,
      fabric: productForm.fabric as CatalogProduct["fabric"],
      tag: productForm.tag,
      price: Number(productForm.price),
      compareAt: productForm.compareAt ? Number(productForm.compareAt) : 0,
      image: productForm.image,
      summary: productForm.summary,
      description: productForm.description,
      includes: productForm.includes,
      features: productForm.features.split("\n").map((line) => line.trim()).filter(Boolean),
      colors: parseColors(productForm.colors),
      sizes: productForm.sizes.split(",").filter(Boolean) as SizeId[],
      sizeDetail: productForm.sizeDetail,
      care: productForm.care,
      published: productForm.published,
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    closePanel();
    router.refresh();
  }

  async function toggleCategoryPublished(category: Category) {
    setTogglingId(`cat:${category.id}`);
    setError(null);
    const result = await toggleCategoryPublishedAction(category.id, !category.published);
    setTogglingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function toggleProductPublished(product: CatalogProduct) {
    setTogglingId(`prod:${product.id}`);
    setError(null);
    const result = await toggleProductPublishedAction(product.id, !product.published);
    setTogglingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function removeCategory(id: string) {
    if (!window.confirm("Delete this category?")) return;
    const result = await deleteCategoryAction(id);
    if (!result.ok) {
      setError(result.error);
      setPanel("category");
      return;
    }
    closePanel();
    router.refresh();
  }

  async function removeProduct(id: string) {
    if (!window.confirm("Delete this product?")) return;
    const result = await deleteProductAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    if (editingProduct === id) closePanel();
    router.refresh();
  }

  return (
    <>
      <div className="admin-toolbar">
        <button className="admin-btn-ghost" type="button" onClick={openAddCategory}>
          Add category
        </button>
        <Link className="admin-btn-gold" href="/admin/products/new">
          + Add product
        </Link>
      </div>

      {panel === "category" ? (
        <section className="admin-card">
          <h2>{editingCategory ? "Edit category" : "Add category"}</h2>
          {error ? <p className="admin-error">{error}</p> : null}
          <form className="admin-form" onSubmit={onSaveCategory}>
            <label>
              Name
              <input
                value={categoryForm.name}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, name: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Slug
              <input
                value={categoryForm.slug}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, slug: event.target.value }))
                }
              />
            </label>
            <label>
              Parent
              <select
                value={categoryForm.parentId}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, parentId: event.target.value }))
                }
              >
                <option value="">None — this is a parent</option>
                {parents.map((parent) => (
                  <option key={parent.id} value={parent.id}>
                    {parent.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Sort
              <input
                type="number"
                value={categoryForm.sortOrder}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, sortOrder: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Description
              <textarea
                value={categoryForm.description}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, description: event.target.value }))
                }
              />
            </label>
            <p className="admin-upload-note full">
              Free plan: images compress to max 50 KB, stored in Supabase Storage bucket{" "}
              <code>catalog</code>.
            </p>
            <ImageUploadField
              label="Image"
              value={categoryForm.image}
              folder="categories"
              placeholder="/collections/bedsheets.jpg"
              onChange={(image) => setCategoryForm((prev) => ({ ...prev, image }))}
            />
            <ImageUploadField
              label="Hover image"
              value={categoryForm.hoverImage}
              folder="categories"
              placeholder="/collections/satin.jpg"
              onChange={(hoverImage) => setCategoryForm((prev) => ({ ...prev, hoverImage }))}
            />
            <label>
              Eyebrow
              <input
                value={categoryForm.eyebrow}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, eyebrow: event.target.value }))
                }
              />
            </label>
            <label>
              Blurb
              <input
                value={categoryForm.blurb}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, blurb: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Collection lede
              <textarea
                value={categoryForm.lede}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, lede: event.target.value }))
                }
              />
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={categoryForm.published}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, published: event.target.checked }))
                }
              />
              Published
            </label>
            <div className="admin-actions">
              <button type="submit" disabled={busy}>
                {busy ? "Saving…" : editingCategory ? "Update" : "Create"}
              </button>
              <button className="ghost" type="button" onClick={closePanel}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {panel === "product" ? (
        <section className="admin-card">
          <h2>{editingProduct ? "Edit product" : "Add product"}</h2>
          {error ? <p className="admin-error">{error}</p> : null}
          <form className="admin-form" onSubmit={onSaveProduct}>
            <label>
              Name
              <input
                value={productForm.name}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, name: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Slug
              <input
                value={productForm.slug}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, slug: event.target.value }))
                }
              />
            </label>
            <label>
              Category
              <select
                value={productForm.categoryId}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, categoryId: event.target.value }))
                }
                required
              >
                <option value="">Choose a category</option>
                {leafCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Fabric
              <select
                value={productForm.fabric}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, fabric: event.target.value }))
                }
              >
                {FABRICS.map((fabric) => (
                  <option key={fabric} value={fabric}>
                    {fabricMeta[fabric].label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Tag
              <input
                value={productForm.tag}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, tag: event.target.value }))
                }
                placeholder="Bestseller"
              />
            </label>
            <label>
              Price
              <input
                type="number"
                min="0"
                value={productForm.price}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, price: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Compare at
              <input
                type="number"
                min="0"
                value={productForm.compareAt}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, compareAt: event.target.value }))
                }
              />
            </label>
            <p className="admin-upload-note full">
              Free plan: images compress to max 50 KB, stored in Supabase Storage bucket{" "}
              <code>catalog</code>.
            </p>
            <ImageUploadField
              label="Product image"
              value={productForm.image}
              folder="products"
              placeholder="/collections/bedsheets.jpg"
              onChange={(image) => setProductForm((prev) => ({ ...prev, image }))}
            />
            <label className="full">
              Summary
              <input
                value={productForm.summary}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, summary: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Description
              <textarea
                value={productForm.description}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, description: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Includes
              <input
                value={productForm.includes}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, includes: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Features (one per line)
              <textarea
                value={productForm.features}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, features: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Colours (name|hex|pattern)
              <textarea
                value={productForm.colors}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, colors: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Sizes
              <span className="admin-size-row">
                {SIZES.map((size) => (
                  <label key={size} className="admin-check">
                    <input
                      type="checkbox"
                      checked={productForm.sizes.split(",").includes(size)}
                      onChange={(event) => {
                        const current = productForm.sizes.split(",").filter(Boolean);
                        const next = event.target.checked
                          ? [...current, size]
                          : current.filter((item) => item !== size);
                        setProductForm((prev) => ({ ...prev, sizes: next.join(",") }));
                      }}
                    />
                    {size}
                  </label>
                ))}
              </span>
            </label>
            <label className="full">
              Size note
              <input
                value={productForm.sizeDetail}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, sizeDetail: event.target.value }))
                }
              />
            </label>
            <label className="full">
              Care
              <textarea
                value={productForm.care}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, care: event.target.value }))
                }
              />
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={productForm.published}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, published: event.target.checked }))
                }
              />
              Published
            </label>
            <div className="admin-actions">
              <button type="submit" disabled={busy}>
                {busy ? "Saving…" : editingProduct ? "Update" : "Create"}
              </button>
              <button className="ghost" type="button" onClick={closePanel}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {error && !panel ? <p className="admin-error">{error}</p> : null}

      {leafCategories.length === 0 ? (
        <section className="admin-panel">
          <h2>No categories yet</h2>
          <p className="admin-lead">Add a category first, then add products under it.</p>
        </section>
      ) : null}

      {leafCategories.map((category) => {
        const rows = grouped.byId.get(category.id) ?? [];
        return (
          <CategoryBlock
            key={category.id}
            category={category}
            products={rows}
            togglingId={togglingId}
            onToggleCategory={() => toggleCategoryPublished(category)}
            onToggleProduct={toggleProductPublished}
            onAddProduct={() => openAddProduct(category.id)}
            onEditCategory={() => openEditCategory(category)}
            onDeleteCategory={() => removeCategory(category.id)}
            onEditProduct={openEditProduct}
            onDeleteProduct={removeProduct}
          />
        );
      })}

      {grouped.leftover.length > 0 ? (
        <section className="admin-cat-block">
          <div className="admin-cat-head">
            <div>
              <span>Unassigned</span>
              <h3>Other products</h3>
            </div>
            <em>{grouped.leftover.length} products</em>
          </div>
          <ProductTable
            products={grouped.leftover}
            togglingId={togglingId}
            onToggle={toggleProductPublished}
            onEdit={openEditProduct}
            onDelete={removeProduct}
          />
        </section>
      ) : null}
    </>
  );
}

function CategoryBlock({
  category,
  products,
  togglingId,
  onToggleCategory,
  onToggleProduct,
  onAddProduct,
  onEditCategory,
  onDeleteCategory,
  onEditProduct,
  onDeleteProduct,
}: {
  category: Category;
  products: CatalogProduct[];
  togglingId: string | null;
  onToggleCategory: () => void;
  onToggleProduct: (product: CatalogProduct) => void;
  onAddProduct: () => void;
  onEditCategory: () => void;
  onDeleteCategory: () => void;
  onEditProduct: (product: CatalogProduct) => void;
  onDeleteProduct: (id: string) => void;
}) {
  const catBusy = togglingId === `cat:${category.id}`;
  return (
    <section className={`admin-cat-block${category.published ? "" : " is-inactive"}`}>
      <div className="admin-cat-head">
        <div className="admin-cat-title">
          {category.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={category.image} alt="" />
          ) : (
            <span className="admin-cat-ph" />
          )}
          <div>
            <span>{category.published ? "Category · Visible" : "Category · Hidden"}</span>
            <h3>{category.name}</h3>
            <p>{category.description || "No description yet."}</p>
          </div>
        </div>
        <div className="admin-cat-tools">
          <em>
            {products.length} {products.length === 1 ? "product" : "products"}
          </em>
          <button
            type="button"
            role="switch"
            aria-checked={category.published}
            className={`admin-toggle${category.published ? " is-active" : ""}`}
            disabled={catBusy}
            onClick={onToggleCategory}
            title={
              category.published
                ? "Active on storefront — click to deactivate"
                : "Deactivated (hidden) — click to activate"
            }
          >
            <span className="admin-toggle-track" aria-hidden="true">
              <span className="admin-toggle-knob" />
            </span>
            <span>{catBusy ? "Saving…" : category.published ? "Active" : "Deactive"}</span>
          </button>
          <Link className="admin-link-gold" href={`/admin/products/new?category=${category.id}`}>
            + Add product
          </Link>
          <button className="admin-icon-btn" type="button" onClick={onEditCategory} aria-label="Edit category">
            Edit
          </button>
          <button
            className="admin-icon-btn is-danger"
            type="button"
            onClick={onDeleteCategory}
            aria-label="Delete category"
          >
            Delete
          </button>
        </div>
      </div>
      <ProductTable
        products={products}
        togglingId={togglingId}
        onToggle={onToggleProduct}
        onEdit={onEditProduct}
        onDelete={onDeleteProduct}
      />
    </section>
  );
}

function ProductTable({
  products,
  togglingId,
  onToggle,
  onEdit,
  onDelete,
}: {
  products: CatalogProduct[];
  togglingId: string | null;
  onToggle: (product: CatalogProduct) => void;
  onEdit: (product: CatalogProduct) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>No.</th>
          <th>Product</th>
          <th>Status</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Compare</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan={7} className="admin-empty">
              No products in this category yet.
            </td>
          </tr>
        ) : (
          products.map((product, index) => {
            const busy = togglingId === `prod:${product.id}`;
            return (
              <tr key={product.id} className={product.published ? "" : "is-inactive"}>
                <td className="admin-no">{String(index + 1).padStart(2, "0")}</td>
                <td>
                  <div className="admin-prod-cell">
                    {product.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.image} alt="" />
                    ) : (
                      <span className="admin-cat-ph" />
                    )}
                    <div>
                      <strong>{product.name}</strong>
                      <small>
                        {product.slug} · {product.fabric}
                        {product.published ? "" : " · hidden"}
                      </small>
                    </div>
                  </div>
                </td>
                <td>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={product.published}
                    className={`admin-toggle${product.published ? " is-active" : ""}`}
                    disabled={busy}
                    onClick={() => onToggle(product)}
                    title={
                      product.published
                        ? "Active on storefront — click to deactivate"
                        : "Deactivated (hidden) — click to activate"
                    }
                  >
                    <span className="admin-toggle-track" aria-hidden="true">
                      <span className="admin-toggle-knob" />
                    </span>
                    <span>{busy ? "Saving…" : product.published ? "Active" : "Deactive"}</span>
                  </button>
                </td>
                <td>
                  {product.stock <= 0 ? (
                    <span className="admin-stock-out">Out of stock</span>
                  ) : (
                    <span>{product.stock} in stock</span>
                  )}
                </td>
                <td>{rupee(product.price)}</td>
                <td className="admin-compare">
                  {product.compareAt ? rupee(product.compareAt) : "—"}
                </td>
                <td>
                  <div className="admin-row-actions">
                    <Link href={`/admin/products/${product.id}`}>Edit</Link>
                    <button className="is-danger" type="button" onClick={() => onDelete(product.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
  );
}
