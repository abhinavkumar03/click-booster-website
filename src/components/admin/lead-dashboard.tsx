"use client";

import { useCallback, useEffect, useState } from "react";
import LeadActivity from "@/components/admin/lead-activity";
import {
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  CalendarDays,
  MessageSquare,
  Download,
} from "lucide-react";

type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "converted"
  | "lost";

type Lead = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  service: string;
  budget: string | null;
  message: string;
  status: LeadStatus;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  created_at: string;
};

type LeadStats = {
  total: number;
  new: number;
  contacted: number;
  qualified: number;
  converted: number;
  lost: number;
};

const STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "lost",
];

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  converted: "Converted",
  lost: "Lost",
};

const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-blue-700",
  contacted: "bg-amber-50 text-amber-700",
  qualified: "bg-purple-50 text-purple-700",
  converted: "bg-green-50 text-green-700",
  lost: "bg-red-50 text-red-700",
};

const EMPTY_STATS: LeadStats = {
  total: 0,
  new: 0,
  contacted: 0,
  qualified: 0,
  converted: 0,
  lost: 0,
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatStatus(status: string) {
  return STATUS_LABELS[status as LeadStatus] || status;
}

export default function LeadDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<LeadStats>(EMPTY_STATS);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const fetchLeads = useCallback(async (signal: AbortSignal) => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
      });

      if (search) params.set("search", search);
      if (status) params.set("status", status);

      const response = await fetch(`/api/admin/leads?${params}`, {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
        signal,
      });

      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load leads.");
      }

      setLeads(result.data);
      setStats(result.stats);
      setTotal(result.pagination.total);
      setTotalPages(result.pagination.totalPages);
      setPage(result.pagination.page);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading leads.",
      );
    } finally {
      if (!signal.aborted) setIsLoading(false);
    }
    }, [page, search, status, refreshKey]);

  useEffect(() => {
    const controller = new AbortController();

    void fetchLeads(controller.signal);

    return () => controller.abort();
  }, [fetchLeads]);

  async function handleStatusUpdate(newStatus: LeadStatus) {
    if (!selectedLead || isUpdatingStatus) return;

    setIsUpdatingStatus(true);
    setStatusError("");

    try {
        const response = await fetch(
        `/api/admin/leads/${selectedLead.id}`,
        {
            method: "PATCH",
            headers: {
            "Content-Type": "application/json",
            },
            credentials: "same-origin",
            body: JSON.stringify({ status: newStatus }),
        },
        );

        const result = await response.json();

        if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
        }

        if (!response.ok) {
        throw new Error(result.message || "Unable to update lead status.");
        }

        setSelectedLead((current) =>
        current ? { ...current, status: newStatus } : null,
        );

        setLeads((current) =>
        current.map((lead) =>
            lead.id === selectedLead.id
            ? { ...lead, status: newStatus }
            : lead,
        ),
        );

        // Refresh statistics from the database.
        setRefreshKey((current) => current + 1);
    } catch (err) {
        setStatusError(
        err instanceof Error
            ? err.message
            : "Unable to update lead status.",
        );
    } finally {
        setIsUpdatingStatus(false);
    }
    }

    function handleExport() {
        const params = new URLSearchParams();

        if (search) params.set("search", search);
        if (status) params.set("status", status);

        window.location.href = `/api/admin/leads/export?${params.toString()}`;
    }

    async function handleDeleteLead() {
        if (!selectedLead || isDeleting) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete the lead from ${selectedLead.full_name}?`,
        );

        if (!confirmed) return;

        setIsDeleting(true);
        setDeleteError("");

        try {
            const response = await fetch(
            `/api/admin/leads/${selectedLead.id}`,
            {
                method: "DELETE",
                credentials: "same-origin",
            },
            );

            const result = await response.json();

            if (response.status === 401) {
            window.location.href = "/admin/login";
            return;
            }

            if (!response.ok) {
            throw new Error(result.message || "Unable to delete lead.");
            }

            setSelectedLead(null);
            setRefreshKey((current) => current + 1);
        } catch (err) {
            setDeleteError(
            err instanceof Error ? err.message : "Unable to delete lead.",
            );
        } finally {
            setIsDeleting(false);
        }
    }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  function handleStatusChange(value: string) {
    setStatus(value);
    setPage(1);
  }

  const summaryCards = [
    { label: "Total Leads", value: stats.total, style: "text-[var(--color-primary)]" },
    { label: "New", value: stats.new, style: "text-blue-700" },
    { label: "Contacted", value: stats.contacted, style: "text-amber-700" },
    { label: "Qualified", value: stats.qualified, style: "text-purple-700" },
    { label: "Converted", value: stats.converted, style: "text-green-700" },
    { label: "Lost", value: stats.lost, style: "text-red-700" },
  ];

  return (
    <div>
      {/* Summary cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]"
          >
            <p className="text-sm text-[var(--color-text-secondary)]">
              {card.label}
            </p>
            <p className={`mt-2 text-2xl font-bold ${card.style}`}>
              {isLoading ? "—" : card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search and filters */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-white p-4 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email or phone..."
              maxLength={100}
              className="w-full rounded-lg border border-[var(--color-border)] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[var(--color-blue)]"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Search
          </button>
        </form>

        <div className="flex gap-2">
          <select
            value={status}
            onChange={(event) => handleStatusChange(event.target.value)}
            className="min-w-36 rounded-lg border border-[var(--color-border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-blue)]"
            aria-label="Filter leads by status"
          >
            <option value="">All statuses</option>
            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {STATUS_LABELS[item]}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              setSearch("");
              setStatus("");
              setPage(1);
            }}
            title="Reset filters"
            aria-label="Reset filters"
            className="flex items-center justify-center rounded-lg border border-[var(--color-border)] px-3 text-gray-600 hover:bg-gray-50"
          >
            <RefreshCw size={17} />
          </button>
        </div>
      </div>

      {/* Leads table */}
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-3 border-b border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 className="font-semibold text-[var(--color-primary)]">
                Website Enquiries
                </h2>
                <span className="text-sm text-[var(--color-text-secondary)]">
                {total} records
                </span>
            </div>

            <button
                type="button"
                onClick={handleExport}
                className="flex items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-surface)]"
            >
                <Download size={17} />
                Export CSV
            </button>
        </div>

        {error && (
          <div
            role="alert"
            className="m-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Lead</th>
                <th className="px-5 py-4 font-semibold">Contact</th>
                <th className="px-5 py-4 font-semibold">Service</th>
                <th className="px-5 py-4 font-semibold">Budget</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                    Loading leads...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                    No leads found.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="cursor-pointer transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[var(--color-primary)]">
                        {lead.full_name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Lead #{lead.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p>{lead.email}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {lead.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4">{lead.service}</td>
                    <td className="px-5 py-4">{lead.budget || "—"}</td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[lead.status]}`}>
                        {formatStatus(lead.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-gray-600">
                      {formatDate(lead.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[var(--color-border)] px-5 py-4">
          <p className="text-sm text-gray-500">
            Page {totalPages === 0 ? 0 : page} of {totalPages}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((current) => current - 1)}
              className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => setPage((current) => current + 1)}
              className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Lead detail modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Lead #{selectedLead.id}
                </p>
                <h3
                  id="lead-detail-title"
                  className="mt-1 text-xl font-bold text-[var(--color-primary)]"
                >
                  {selectedLead.full_name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close lead details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DetailItem icon={<Mail size={17} />} label="Email">
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="break-all text-[var(--color-blue)] hover:underline"
                >
                  {selectedLead.email}
                </a>
              </DetailItem>

              <DetailItem icon={<Phone size={17} />} label="Phone">
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="text-[var(--color-blue)] hover:underline"
                >
                  {selectedLead.phone}
                </a>
              </DetailItem>

              <DetailItem label="Service">
                {selectedLead.service}
              </DetailItem>

              <DetailItem label="Budget">
                {selectedLead.budget || "Not provided"}
              </DetailItem>

              <div>
                <label
                    htmlFor="lead-status"
                    className="mb-2 block text-xs font-medium text-gray-500"
                >
                    Lead Status
                </label>

                <select
                    id="lead-status"
                    value={selectedLead.status}
                    disabled={isUpdatingStatus}
                    onChange={(event) =>
                    handleStatusUpdate(event.target.value as LeadStatus)
                    }
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-medium text-[var(--color-primary)] outline-none focus:border-[var(--color-blue)] disabled:opacity-60"
                >
                    {STATUSES.map((item) => (
                    <option key={item} value={item}>
                        {STATUS_LABELS[item]}
                    </option>
                    ))}
                </select>

                {isUpdatingStatus && (
                    <p className="mt-1 text-xs text-gray-500">Updating status...</p>
                )}

                {statusError && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                    {statusError}
                    </p>
                )}
                </div>

              <DetailItem icon={<CalendarDays size={17} />} label="Submitted">
                {formatDate(selectedLead.created_at)}
              </DetailItem>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <MessageSquare size={17} />
                Message
              </div>
              <p className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                {selectedLead.message}
              </p>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-5">
              <h4 className="mb-3 text-sm font-semibold text-[var(--color-primary)]">
                Campaign information
              </h4>
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <DetailItem label="UTM Source">
                  {selectedLead.utm_source || "—"}
                </DetailItem>
                <DetailItem label="UTM Medium">
                  {selectedLead.utm_medium || "—"}
                </DetailItem>
                <DetailItem label="UTM Campaign">
                  {selectedLead.utm_campaign || "—"}
                </DetailItem>
              </div>
            </div>
            <LeadActivity leadId={selectedLead.id} />
            <div className="mt-6 border-t border-gray-100 pt-5">
            {deleteError && (
                <p role="alert" className="mb-3 text-sm text-red-600">
                {deleteError}
                </p>
            )}

            <button
                type="button"
                onClick={handleDeleteLead}
                disabled={isDeleting || isUpdatingStatus}
                className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isDeleting ? "Deleting..." : "Delete Lead"}
            </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailItem({
  icon,
  label,
  children,
}: {
  icon?: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 flex items-center gap-2 text-xs font-medium text-gray-500">
        {icon}
        {label}
      </p>
      <div className="text-sm font-medium text-[var(--color-primary)]">
        {children}
      </div>
    </div>
  );
}