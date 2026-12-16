import { Suspense } from "react";
import { AdminPlaceholder } from "../_placeholder";

export default function Page() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading…</p>}>
      <AdminPlaceholder
        kicker="Payment logs"
        title="Payment logs"
        note="COD and online payment records."
      />
    </Suspense>
  );
}
