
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
  description: string;
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch("/api/jobs");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load jobs");
        }

        setJobs(data);
      } catch {
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location} ${job.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="font-semibold text-blue-700">
          ← Home
        </a>

        <h1 className="mt-6 text-4xl font-bold text-slate-900">
          Find Your Dream Job
        </h1>

        <p className="mt-2 text-slate-600">
          Explore opportunities available on CareerHub.
        </p>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by job, company, location..."
          className="mt-7 w-full rounded-lg border border-slate-300 bg-white p-4 text-slate-900 placeholder:text-slate-500"
        />

        {loading && (
          <p className="mt-8 text-slate-700">Loading jobs...</p>
        )}

        {error && (
          <p className="mt-8 text-red-600">{error}</p>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <p className="mt-8 text-slate-700">
            No jobs found. Please check again later.
          </p>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-xl bg-white p-6 shadow-md"
            >
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                {job.category}
              </span>

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {job.title}
              </h2>

              <p className="mt-1 font-semibold text-slate-700">
                {job.company}
              </p>

              <p className="mt-3 text-slate-600">
                📍 {job.location}
              </p>

              <p className="mt-1 text-slate-600">
                💼 {job.type}
              </p>

              <p className="mt-1 font-semibold text-slate-800">
                {job.salary}
              </p>

              <p className="mt-4 text-sm text-slate-600">
                {job.description}
              </p>

              <a
                href={`/login?jobId=${job.id}`}
                className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
