
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [role, setRole] = useState("Job Seeker");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      alert("Registration successful! Please login.");
      router.push("/login");

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <a href="/" className="text-sm font-semibold text-blue-700">
          ← Back to Home
        </a>

        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Create Account
        </h1>

        <p className="mt-2 text-slate-700">
          Join CareerHub and explore new opportunities.
        </p>

        <form onSubmit={handleRegister} className="mt-7 space-y-5">

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Register As
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900"
            >
              <option>Job Seeker</option>
              <option>Recruiter</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900 placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900 placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-900">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900 placeholder:text-slate-500"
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
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-6 text-center text-slate-800">
          Already have an account?{" "}
          <a href="/login" className="font-bold text-blue-700 hover:underline">
            Login
          </a>
        </p>

      </div>
    </main>
  );
}
    