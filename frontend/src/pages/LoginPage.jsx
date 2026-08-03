import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function BankIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10"
    >
      <path
        d="M2 9.5L12 4L22 9.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 10V19M9 10V19M15 10V19M20 10V19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2 20.5H22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2 19H22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    login(form.username, form.password)
      .then(() => navigate("/services"))
      .catch((err) => setError(err.message))
      .finally(() => setSubmitting(false));
  }

  return (
    <div className="flex min-h-[calc(100vh-128px)] items-center justify-center bg-[#faf6ee] px-6 py-16">
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-[#d9c6a3] bg-white shadow-sm">
        <div className="flex flex-col items-center gap-2 bg-[#234d35] px-8 py-8 text-white">
          <BankIcon />
          <h1 className="text-xl font-semibold tracking-wide">BankUI</h1>
          <p className="text-sm text-[#d9c6a3]">Online Banking Sign In</p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-8">
          {error && (
            <p className="mb-5 rounded border border-[#d9c6a3] bg-[#f5ecdc] px-4 py-2 text-sm text-[#8b5e34]">
              {error}
            </p>
          )}

          <label className="block text-sm font-medium text-stone-700">
            Username
            <input
              className="mt-1 w-full rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#234d35]"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              autoComplete="username"
              required
            />
          </label>

          <label className="mt-4 block text-sm font-medium text-stone-700">
            Password
            <input
              className="mt-1 w-full rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#234d35]"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="current-password"
              required
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded bg-[#234d35] px-4 py-2 font-medium text-white transition hover:bg-[#1a3a28] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>

          <p className="mt-6 text-center text-xs text-stone-500">
            Access restricted to authorized account holders.
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
