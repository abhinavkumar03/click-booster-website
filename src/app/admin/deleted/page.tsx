import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

import AdminHeader from "@/components/admin/admin-header";
import DeletedLeadsDashboard from "@/components/admin/deleted-leads-dashboard";

export default async function DeletedLeadsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;

  if (!token || !(await verifyAdminSession(token))) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <AdminHeader />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
        >
          <ArrowLeft size={16} />
          Back to Lead Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--color-primary)]">
            Deleted Leads
          </h1>

          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Review deleted enquiries, inspect their activity, and restore records.
          </p>
        </div>

        <DeletedLeadsDashboard />
      </div>
    </main>
  );
}