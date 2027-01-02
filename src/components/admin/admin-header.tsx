"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, Trash2 } from "lucide-react";
import Link from "next/link";

export default function AdminHeader() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setIsLoggingOut(true);
    setError("");

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Unable to log out. Please try again.");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Logout failed. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white">
            <LayoutDashboard size={20} />
          </div>

          <div>
            <p className="font-bold text-[var(--color-primary)]">
              Click Booster
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Admin Panel
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          {error && (
            <span role="alert" className="text-xs text-red-600">
              {error}
            </span>
          )}

          <Link
            href="/admin/deleted"
            className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition hover:text-[var(--color-primary)]"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Deleted Leads</span>
          </Link>

          <Link
            href="/admin/activity"
            className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
            >
            Activity Log
            </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-surface)] disabled:opacity-60"
          >
            <LogOut size={16} />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
}
