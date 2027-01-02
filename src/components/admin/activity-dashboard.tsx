"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Search,
} from "lucide-react";

type ActivityRecord = {
  id: number;
  lead_id: number;
  action: string;
  previous_status: string | null;
  new_status: string | null;
  performed_by: string;
  created_at: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const actionOptions = [
  { value: "", label: "All activities" },
  { value: "status_changed", label: "Status changes" },
  { value: "soft_deleted", label: "Soft deletions" },
  { value: "restored", label: "Restorations" },
  { value: "permanently_deleted", label: "Permanent deletions" },
];

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getActionLabel(action: string) {
  const labels: Record<string, string> = {
    status_changed: "Status changed",
    soft_deleted: "Lead deleted",
    restored: "Lead restored",
    permanently_deleted: "Permanently deleted",
  };

  return labels[action] || action.replaceAll("_", " ");
}

function getActionStyle(action: string) {
  switch (action) {
    case "status_changed":
      return "bg-blue-50 text-blue-700";

    case "soft_deleted":
      return "bg-orange-50 text-orange-700";

    case "restored":
      return "bg-green-50 text-green-700";

    case "permanently_deleted":
      return "bg-red-50 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function ActivityDashboard() {
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 30,
    total: 0,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [action, setAction] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchActivities = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          search,
          action,
        });

        const response = await fetch(
          `/api/admin/activity?${params.toString()}`,
          {
            cache: "no-store",
            signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Unable to load activity history."
          );
        }

        setActivities(result.data || []);
        setPagination(result.pagination);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [page, search, action]
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchActivities(controller.signal);

    return () => controller.abort();
  }, [fetchActivities]);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Total activity records
            </p>

            <p className="mt-2 text-3xl font-bold text-[var(--color-primary)]">
              {pagination.total.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--color-surface)] p-3">
            <Activity
              size={24}
              className="text-[var(--color-blue)]"
            />
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search lead name, email, phone or ID..."
            className="w-full rounded-lg border border-[var(--color-border)] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--color-blue)]"
          />
        </div>

        <select
          value={action}
          onChange={(event) => {
            setAction(event.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-primary)] outline-none focus:border-[var(--color-blue)]"
        >
          {actionOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Errors */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Activity records */}
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-sm">
        <div className="border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="font-semibold text-[var(--color-primary)]">
            Activity records
          </h2>

          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Administrative history across all leads.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-[var(--color-text-secondary)]">
            <Loader2 size={18} className="animate-spin" />
            Loading activity...
          </div>
        ) : activities.length === 0 ? (
          <div className="p-12 text-center">
            <Activity
              size={32}
              className="mx-auto text-[var(--color-text-secondary)]"
            />

            <p className="mt-3 font-medium text-[var(--color-primary)]">
              No activity found
            </p>

            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Try changing your search or activity filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-border)]">
            {activities.map((record) => (
              <div
                key={record.id}
                className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getActionStyle(record.action)}`}
                    >
                      {getActionLabel(record.action)}
                    </span>

                    <span className="text-xs text-[var(--color-text-secondary)]">
                      Lead #{record.lead_id}
                    </span>
                  </div>

                  <p className="mt-3 font-medium text-[var(--color-primary)]">
                    {record.full_name || "Permanently deleted lead"}
                  </p>

                  {record.email && (
                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                      {record.email}
                    </p>
                  )}

                  {record.phone && (
                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                      {record.phone}
                    </p>
                  )}

                  {record.action === "status_changed" && (
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                      Changed from{" "}
                      <span className="font-semibold capitalize text-[var(--color-primary)]">
                        {record.previous_status}
                      </span>{" "}
                      to{" "}
                      <span className="font-semibold capitalize text-[var(--color-primary)]">
                        {record.new_status}
                      </span>
                    </p>
                  )}

                  {record.action === "restored" && (
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                      Restored with status{" "}
                      <span className="font-semibold capitalize text-[var(--color-primary)]">
                        {record.new_status}
                      </span>
                    </p>
                  )}

                  <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                    Performed by: {record.performed_by}
                  </p>
                </div>

                <div className="shrink-0 text-xs text-[var(--color-text-secondary)]">
                  {formatDate(record.created_at)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[var(--color-border)] px-5 py-4">
            <p className="text-xs text-[var(--color-text-secondary)]">
              Page {page} of {pagination.totalPages}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-[var(--color-border)] p-2 disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-[var(--color-border)] p-2 disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}