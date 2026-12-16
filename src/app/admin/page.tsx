import { Suspense } from "react";
import { getCategoryTree } from "@/backend/categories";
import { requireAdmin } from "@/backend/guard";
import { listOrders } from "@/backend/orders";
import { countProducts } from "@/backend/products";

export default function AdminHomePage() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading overview…</p>}>
      <AdminHome />
    </Suspense>
  );
}

async function AdminHome() {
  await requireAdmin();
  const [tree, productCount, orders] = await Promise.all([
    getCategoryTree(),
    countProducts(),
    listOrders().catch(() => []),
  ]);
  const children = tree.flatMap((parent) => parent.children);
  const published = [...tree, ...children].filter((item) => item.published).length;
  const recent = [...children].slice(-8).reverse();
  const paidOrders = orders.filter((order) => order.paymentStatus === "paid").length;

  return (
    <>
      <p className="admin-kicker">Overview</p>
      <h1>Overview</h1>
      <p className="admin-lead">
        Indibeds shop snapshot — catalog health, live rooms, and order volume.
      </p>

      <section className="admin-stats">
        <article className="admin-stat">
          <span>Parent categories</span>
          <strong>{tree.length}</strong>
          <small>Top-level rooms</small>
        </article>
        <article className="admin-stat">
          <span>Child categories</span>
          <strong>{children.length}</strong>
          <small>Collection pages</small>
        </article>
        <article className="admin-stat">
          <span>Published</span>
          <strong>{published}</strong>
          <small>Visible in the shop</small>
        </article>
        <article className="admin-stat">
          <span>Products</span>
          <strong>{productCount}</strong>
          <small>Live catalog SKUs</small>
        </article>
        <article className="admin-stat">
          <span>Orders</span>
          <strong>{orders.length}</strong>
          <small>{paidOrders} paid via Razorpay</small>
        </article>
      </section>

      <section className="admin-panel">
        <h2>Recent categories</h2>
        <p className="admin-lead">Newest child categories in the tree.</p>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Parent</th>
              <th>Slug</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No child categories yet.
                </td>
              </tr>
            ) : (
              recent.map((item) => {
                const parent = tree.find((node) => node.id === item.parentId);
                return (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                      <small>{item.description || "—"}</small>
                    </td>
                    <td>{parent?.name ?? "—"}</td>
                    <td>/{item.slug}</td>
                    <td className="admin-status">{item.published ? "Live" : "Hidden"}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </section>
    </>
  );
}
