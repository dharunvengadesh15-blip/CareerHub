
"use client";

import { useEffect, useState } from "react";

type Application = {
  id: number;
  phone: string;
  resume: string;
  status: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
  job: {
    title: string;
    company: string;
  };
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await fetch("/api/recruiter-applications");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load applications");
        }

        setApplications(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  async function updateStatus(applicationId: number, status: string) {
    setUpdatingId(applicationId);
    setError("");

    try {
      const response = await fetch("/api/recruiter-applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ applicationId, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setApplications((previous) =>
        previous.map((application) =>
          application.id === applicationId
            ? { ...application, status }
            : application
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <a href="/dashboard" className="font-semibold text-blue-700">
          ← Back to Dashboard
        </a>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Received Applications
        </h1>

        <p className="mt-2 text-slate-600">
          View candidates who applied for your jobs.
        </p>

        {loading && (
          <p className="mt-8 text-slate-700">Loading applications...</p>
        )}

        {error && (
          <p className="mt-8 font-semibold text-red-600">{error}</p>
        )}

        {!loading && !error && applications.length === 0 && (
          <div className="mt-8 rounded-xl bg-white p-8 shadow">
            <p className="text-slate-700">No applications received yet.</p>
          </div>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {applications.map((application) => (
            <div
              key={application.id}
              className="rounded-xl bg-white p-6 shadow"
            >
              <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                application.status === "Confirmed"
                  ? "bg-green-100 text-green-700"
                  : application.status === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-blue-100 text-blue-700"
              }`}>
                {application.status}
              </span>

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {application.user.name}
              </h2>

              <p className="mt-1 text-slate-600">
                {application.user.email}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="font-semibold text-slate-900">
                  Applied for: {application.job.title}
                </p>
                <p className="mt-1 text-slate-600">
                  Company: {application.job.company}
                </p>
                <p className="mt-2 text-slate-600">
                  Phone: {application.phone}
                </p>
                <p className="mt-2 text-slate-600">
                  Resume: {application.resume}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Applied on:{" "}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>
              </div>

              {application.status === "Pending" && (
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => updateStatus(application.id, "Confirmed")}
                    disabled={updatingId !== null}
                    className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    {updatingId === application.id ? "Updating..." : "Confirm"}
                  </button>

                  <button
                    onClick={() => updateStatus(application.id, "Rejected")}
                    disabled={updatingId !== null}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {updatingId === application.id ? "Updating..." : "Reject"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
