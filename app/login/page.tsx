
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      alert("Login successful!");

      if (data.user.role === "Recruiter") {
  router.push("/dashboard");
} else {
  const jobId = searchParams.get("jobId");

  if (jobId) {
    router.push(`/apply?jobId=${jobId}`);
  } else {
    router.push("/jobs");
  }
}

      router.refresh();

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
          Welcome Back
        </h1>

        <p className="mt-2 text-slate-700">
          Login to your CareerHub account.
        </p>

        <form onSubmit={handleLogin} className="mt-7 space-y-5">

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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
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
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="mt-6 text-center text-slate-800">
          Don't have an account?{" "}
          <a
            href="/register"
            className="font-bold text-blue-700 hover:underline"
          >
            Sign Up
          </a>
        </p>

      </div>
    </main>
  );
}
