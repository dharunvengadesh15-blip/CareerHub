
"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  category: string;
  createdAt: string;
  _count: {
    applications: number;
  };
};

export default function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMyJobs() {
      try {
        const response = await fetch("/api/my-jobs");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load dashboard");
        }

        setJobs(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMyJobs();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Recruiter Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Manage your job postings and applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
  <a
    href="/applications"
    className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
  >
    View Applications
  </a>

  <a
    href="/post-job"
    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
  >
    + Post New Job
  </a>
</div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-slate-600">Total Jobs Posted</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-700">
              {jobs.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-slate-600">Total Applications</p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {jobs.reduce(
                (total, job) => total + job._count.applications,
                0
              )}
            </h2>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold text-slate-900">
          My Job Postings
        </h2>

        {loading && (
          <p className="mt-5 text-slate-700">Loading dashboard...</p>
        )}

        {error && (
          <p className="mt-5 font-semibold text-red-600">{error}</p>
        )}

        {!loading && !error && jobs.length === 0 && (
          <p className="mt-5 rounded-xl bg-white p-6 text-slate-700">
            You haven't posted any jobs yet.
          </p>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-xl bg-white p-6 shadow"
            >
              <h3 className="text-xl font-bold text-slate-900">
                {job.title}
              </h3>

              <p className="mt-1 text-slate-700">{job.company}</p>

              <p className="mt-3 text-slate-600">
                📍 {job.location}
              </p>

              <p className="mt-1 text-slate-600">
                💼 {job.type}
              </p>

              <p className="mt-1 text-slate-600">
                Salary: {job.salary}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="font-semibold text-blue-700">
                  Applications Received: {job._count.applications}
                </p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="/jobs"
          className="mt-8 inline-block font-semibold text-blue-700"
        >
          ← View All Jobs
        </a>

      </div>
    </main>
  );
}
