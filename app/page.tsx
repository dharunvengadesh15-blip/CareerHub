
"use client";

import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const jobs = [
    { title: "Frontend Developer", company: "Tech Solutions", location: "Coimbatore", type: "Full Time", salary: "₹4-6 LPA", icon: "💻" },
    { title: "Python Developer", company: "CodeWorks", location: "Chennai", type: "Full Time", salary: "₹5-8 LPA", icon: "🐍" },
    { title: "UI/UX Designer", company: "Creative Studio", location: "Bangalore", type: "Remote", salary: "₹3-5 LPA", icon: "🎨" },
    { title: "Java Developer", company: "Innovate Tech", location: "Hyderabad", type: "Full Time", salary: "₹4-7 LPA", icon: "☕" },
  ];

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navbar */}
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-8 py-5 shadow-sm">
        <a href="/" className="text-2xl font-bold text-blue-600">
          CareerHub.
        </a>

        <div className="flex flex-wrap items-center gap-4">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/jobs" className="hover:text-blue-600">Find Jobs</a>
          <a href="/login" className="hover:text-blue-600">Login</a>
          <a href="/register" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Sign Up
          </a>
          <a href="/dashboard" className="hover:text-blue-600">Dashboard</a>
          <a href="/post-job" className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50">
            Post a Job
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-600 px-6 py-24 text-center text-white">
        <h2 className="text-4xl font-bold md:text-5xl">
          Find Your Dream Job Today
        </h2>

        <p className="mt-5 text-lg text-blue-100">
          Discover opportunities and build your future with CareerHub.
        </p>

        <div className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 rounded-xl bg-white p-3 sm:flex-row">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title, company or location..."
            className="min-w-0 flex-1 rounded-lg px-4 py-3 text-slate-900 outline-none"
          />

          <a
            href="#jobs"
            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white"
          >
            Search Jobs
          </a>
        </div>
      </section>

      {/* Jobs Section */}
      <section id="jobs" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Latest Job Openings</h2>
          <p className="mt-2 text-slate-500">
            Explore opportunities waiting for you.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredJobs.map((job, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-50 p-4 text-3xl">
                  {job.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-slate-500">{job.company}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
                <span>📍 {job.location}</span>
                <span>💼 {job.type}</span>
                <span>💰 {job.salary}</span>
              </div>

              <a
                href="/login"
                className="mt-6 block rounded-lg bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <p className="py-10 text-center text-slate-500">
            No jobs found.
          </p>
        )}

        <div className="mt-10 text-center">
          <a
            href="/jobs"
            className="inline-block rounded-lg border border-blue-600 px-7 py-3 font-semibold text-blue-600 hover:bg-blue-50"
          >
            View All Jobs →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">CareerHub.</h2>

        <p className="mt-2 text-sm text-slate-400">
          Connecting talent with opportunities.
        </p>

        <p className="mt-4 text-xs text-slate-500">
          © 2026 CareerHub. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
  