import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

import AdminHeader from "@/components/admin/admin-header";
import LeadDashboard from "@/components/admin/lead-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;

  if (!token || !(await verifyAdminSession(token))) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <AdminHeader />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--color-primary)]">
            Lead Dashboard
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Manage and track enquiries submitted through your website.
          </p>
        </div>

        <LeadDashboard />
      </div>
    </main>
  );
}