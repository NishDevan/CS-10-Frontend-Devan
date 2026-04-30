"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login gagal.");
      }

      if (data.payload?.token) {
        localStorage.setItem("token", data.payload.token);
      }

      router.push("/items");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col justify-center gap-6">
        <h1 className="text-4xl leading-tight sm:text-5xl">
          Login untuk mengelola toko kamu!
        </h1>
        <p className="text-slate-600 text-lg">
          Gunakan akun yang sudah terdaftar untuk melihat daftar barang.
        </p>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-xl shadow-orange-100/60">
        <h2 className="text-2xl font-semibold">Login</h2>
        <p className="text-sm text-slate-500">
          Gunakan email dan password yang valid.
        </p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm">
            Email
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="email"
              name="email"
              placeholder="example@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="grid gap-2 text-sm">
            Password
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="password"
              name="password"
              placeholder="********"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>

          {error ? (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}