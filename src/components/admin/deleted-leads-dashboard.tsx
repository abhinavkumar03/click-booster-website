"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  History,
  Loader2,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import LeadActivity from "@/components/admin/lead-activity";

type DeletedLead = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  service: string;
  budget: string | null;
  message: string;
  status: string;
  deleted_at: string;
  created_at: string;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export default function DeletedLeadsDashboard() {
  const [leads, setLeads] = useState<DeletedLead[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [permanentlyDeletingId, setPermanentlyDeletingId] = 
  useState<number | null>(null);

  const fetchDeletedLeads = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          search,
        });

        const response = await fetch(
          `/api/admin/leads/deleted?${params.toString()}`,
          {
            cache: "no-store",
            signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Unable to load deleted leads."
          );
        }

        setLeads(result.data || []);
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
    [page, search]
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchDeletedLeads(controller.signal);

    return () => controller.abort();
  }, [fetchDeletedLeads]);

  async function handleRestore(lead: DeletedLead) {
    const confirmed = window.confirm(
      `Restore the lead submitted by ${lead.full_name}?`
    );

    if (!confirmed) return;

    try {
      setRestoringId(lead.id);
      setError("");

      const response = await fetch(
        `/api/admin/leads/${lead.id}/restore`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to restore lead.");
      }

      setLeads((current) =>
        current.filter((item) => item.id !== lead.id)
      );

      setPagination((current) => ({
        ...current,
        total: Math.max(0, current.total - 1),
      }));

      if (selectedLeadId === lead.id) {
        setSelectedLeadId(null);
      }

      // Refresh the current page if it becomes empty.
      if (leads.length === 1 && page > 1) {
        setPage((current) => current - 1);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to restore lead."
      );
    } finally {
      setRestoringId(null);
    }
  }

  async function handlePermanentDelete(lead: DeletedLead) {
    const confirmation = window.prompt(
        `This action cannot be undone.\n\nPermanently delete ${lead.full_name} and their stored lead information?\n\nType DELETE to confirm.`
    );

    if (confirmation !== "DELETE") {
        return;
    }

    try {
        setPermanentlyDeletingId(lead.id);
        setError("");

        const response = await fetch(
        `/api/admin/leads/${lead.id}/permanent`,
        {
            method: "DELETE",
        }
        );

        const result = await response.json();

        if (!response.ok) {
        throw new Error(
            result.error || "Unable to permanently delete lead."
        );
        }

        setLeads((current) =>
        current.filter((item) => item.id !== lead.id)
        );

        setPagination((current) => ({
        ...current,
        total: Math.max(0, current.total - 1),
        }));

        if (selectedLeadId === lead.id) {
        setSelectedLeadId(null);
        }

        if (leads.length === 1 && page > 1) {
        setPage((current) => current - 1);
        }
    } catch (err) {
        setError(
        err instanceof Error
            ? err.message
            : "Unable to permanently delete lead."
        );
    } finally {
        setPermanentlyDeletingId(null);
    }
    }

  function formatDate(value: string) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Deleted leads
            </p>
            <Trash2
              size={20}
              className="text-red-500"
            />
          </div>

          <p className="mt-3 text-3xl font-bold text-[var(--color-primary)]">
            {pagination.total}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Current page
            </p>
            <History
              size={20}
              className="text-[var(--color-blue)]"
            />
          </div>

          <p className="mt-3 text-3xl font-bold text-[var(--color-primary)]">
            {pagination.totalPages > 0 ? page : 0}
            <span className="text-base font-normal text-[var(--color-text-secondary)]">
              {" "}of {pagination.totalPages}
            </span>
          </p>
        </div>
      </div>

      {/* Search */}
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
            placeholder="Search by name, email or phone..."
            className="w-full rounded-lg border border-[var(--color-border)] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--color-blue)]"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Leads table */}
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-sm">
        <div className="border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="font-semibold text-[var(--color-primary)]">
            Deleted records
          </h2>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Restoring a lead makes it visible in the main dashboard again.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-[var(--color-text-secondary)]">
            <Loader2 size={18} className="animate-spin" />
            Loading deleted leads...
          </div>
        ) : leads.length === 0 ? (
          <div className="p-12 text-center">
            <Trash2
              size={32}
              className="mx-auto text-[var(--color-text-secondary)]"
            />
            <p className="mt-3 font-medium text-[var(--color-primary)]">
              No deleted leads found
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Deleted records will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--color-surface)] text-xs uppercase text-[var(--color-text-secondary)]">
                <tr>
                  <th className="px-5 py-4">Lead</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Previous status</th>
                  <th className="px-5 py-4">Deleted on</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--color-border)]">
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-[var(--color-primary)]">
                        {lead.full_name}
                      </p>
                      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                        {lead.email}
                      </p>
                      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                        {lead.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-[var(--color-primary)]">
                      {lead.service}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                        {lead.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-[var(--color-text-secondary)]">
                      {formatDate(lead.deleted_at)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedLeadId(
                              selectedLeadId === lead.id
                                ? null
                                : lead.id
                            )
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-blue)] hover:underline"
                        >
                          <History size={14} />
                          Activity
                        </button>

                        <button
                          type="button"
                          onClick={() => handleRestore(lead)}
                          disabled={restoringId === lead.id}
                          className="inline-flex items-center gap-1 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-xs font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {restoringId === lead.id ? (
                            <Loader2
                              size={14}
                              className="animate-spin"
                            />
                          ) : (
                            <RotateCcw size={14} />
                          )}
                          Restore
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePermanentDelete(lead)}
                            disabled={
                                restoringId === lead.id ||
                                permanentlyDeletingId === lead.id
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                            {permanentlyDeletingId === lead.id ? (
                                <Loader2 size={14} className="animate-spin" />
                            ) : (
                                <AlertTriangle size={14} />
                            )}
                            Delete Permanently
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

      {/* Activity history */}
      {selectedLeadId !== null && (
        <div className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-[var(--color-primary)]">
                Lead activity
              </h2>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                Lead ID: {selectedLeadId}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedLeadId(null)}
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
            >
              Close
            </button>
          </div>

          <LeadActivity leadId={selectedLeadId} />
        </div>
      )}
    </div>
  );
}