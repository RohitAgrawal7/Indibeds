import { requireAdmin } from "@/backend/guard";

export async function AdminPlaceholder({
  kicker,
  title,
  note,
}: {
  kicker: string;
  title: string;
  note: string;
}) {
  await requireAdmin();
  return (
    <>
      <p className="admin-kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="admin-lead">{note}</p>
      <section className="admin-panel">
        <h2>Ready in the shell</h2>
        <p className="admin-lead">
          Navigation and layout are live. Data tools for this section will connect here without
          changing the admin chrome.
        </p>
      </section>
    </>
  );
}
