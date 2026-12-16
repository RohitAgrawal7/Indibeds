import { Suspense } from "react";
import { AdminPlaceholder } from "../_placeholder";

export default function Page() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading…</p>}>
      <AdminPlaceholder kicker="Offers" title="Offers" note="FOMO Sale and festival edits." />
    </Suspense>
  );
}
