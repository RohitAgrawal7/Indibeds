import { Suspense } from "react";
import { AdminPlaceholder } from "../_placeholder";

export default function Page() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading…</p>}>
      <AdminPlaceholder kicker="Coupons" title="Coupons" note="Discount codes for the bag." />
    </Suspense>
  );
}
