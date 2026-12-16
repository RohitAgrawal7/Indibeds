import type { Metadata } from "next";
import { AdminChrome } from "@/components/admin-chrome";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin · Indibeds",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell" data-admin-theme="indibeds">
      <AdminChrome>{children}</AdminChrome>
    </div>
  );
}
