
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PostJobPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    salary: "",
    category: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to post job");
        return;
      }

      alert("Job posted successfully!");
      router.push("/jobs");
      router.refresh();

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">

        <a href="/" className="font-semibold text-blue-700">
          ← Home
        </a>

        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Post a Job
        </h1>

        <p className="mt-2 text-slate-600">
          Add a new job opportunity to CareerHub.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Job Title
            </label>
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Web Developer"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Company Name
            </label>
            <input
              name="company"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Enter company name"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Location
            </label>
            <input
              name="location"
              required
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Coimbatore"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Job Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900"
            >
              <option>Full Time</option>
              <option>Part Time</option>
              <option>Internship</option>
              <option>Remote</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Salary
            </label>
            <input
              name="salary"
              required
              value={form.salary}
              onChange={handleChange}
              placeholder="e.g. ₹3–5 LPA"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Category
            </label>
            <input
              name="category"
              required
              value={form.category}
              onChange={handleChange}
              placeholder="e.g. IT"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Job Description
            </label>
            <textarea
              name="description"
              required
              rows={5}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the job responsibilities and requirements..."
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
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
            {loading ? "Posting..." : "Post Job"}
          </button>

        </form>
      </div>
    </main>
  );
}
