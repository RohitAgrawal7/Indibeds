import { Suspense } from "react";
import { AdminPlaceholder } from "../_placeholder";

export default function Page() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading…</p>}>
      <AdminPlaceholder
        kicker="Ready to ship"
        title="Ready to ship"
        note="Packed orders waiting for dispatch."
      />
    </Suspense>
  );
}
