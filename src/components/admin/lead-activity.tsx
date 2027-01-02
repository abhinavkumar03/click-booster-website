"use client";

import { useEffect, useState } from "react";
import { Clock, History, Loader2 } from "lucide-react";

type Activity = {
  id: number;
  action: string;
  previous_status: string | null;
  new_status: string | null;
  performed_by: string;
  created_at: string;
};

type LeadActivityProps = {
  leadId: number | string;
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function LeadActivity({ leadId }: LeadActivityProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchActivity() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/admin/leads/${leadId}/activity`,
          {
            method: "GET",
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Unable to load activity history."
          );
        }

        setActivities(result.data || []);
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
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchActivity();

    return () => controller.abort();
  }, [leadId]);

  return (
    <section className="mt-6 border-t border-[var(--color-border)] pt-6">
      <div className="mb-4 flex items-center gap-2">
        <History
          size={18}
          className="text-[var(--color-primary)]"
        />
        <h3 className="text-base font-semibold text-[var(--color-primary)]">
          Activity History
        </h3>
      </div>

      {loading && (
        <div className="flex items-center gap-2 py-4 text-sm text-[var(--color-text-secondary)]">
          <Loader2 size={16} className="animate-spin" />
          Loading activity...
        </div>
      )}

      {!loading && error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && activities.length === 0 && (
        <p className="rounded-lg bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-secondary)]">
          No activity recorded for this lead yet.
        </p>
      )}

      {!loading && !error && activities.length > 0 && (
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface)]">
                <Clock
                  size={15}
                  className="text-[var(--color-text-secondary)]"
                />
              </div>

              <div className="min-w-0 flex-1">
                {activity.action === "status_changed" ? (
                  <p className="text-sm text-[var(--color-primary)]">
                    Status changed from{" "}
                    <span className="font-semibold">
                      {activity.previous_status}
                    </span>{" "}
                    to{" "}
                    <span className="font-semibold">
                      {activity.new_status}
                    </span>
                  </p>
                ) : activity.action === "soft_deleted" ? (
                  <p className="text-sm font-semibold text-red-600">
                    Lead moved to deleted records
                  </p>
                ) : (
                  <p className="text-sm text-[var(--color-primary)]">
                    {activity.action.replaceAll("_", " ")}
                  </p>
                )}

                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  By {activity.performed_by}
                </p>

                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  {formatDate(activity.created_at)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}