
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function ApplyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const jobId = searchParams.get("jobId");

  const [phone, setPhone] = useState("");
  const [resume, setResume] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!jobId) {
      setError("Invalid job. Please select a job first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: Number(jobId),
          phone,
          resume,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Application failed");
        return;
      }

      alert("Application submitted successfully!");
      router.push("/jobs");

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <a href="/jobs" className="font-semibold text-blue-700">
          ← Back to Jobs
        </a>

        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Apply for Job
        </h1>

        <p className="mt-2 text-slate-600">
          Submit your application to the recruiter.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Resume File
            </label>
            <input
              type="file"
              required
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResume(e.target.files?.[0]?.name || "")
              }
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
            <p className="mt-1 text-xs text-slate-500">
              Currently, only the resume filename is stored.
            </p>
          </div>

          {error && (
            <p className="text-sm font-semibold text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </main>
  );
}
