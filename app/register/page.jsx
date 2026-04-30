"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
  });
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
      const payload = { ...form };
      if (!payload.phone) {
        delete payload.phone;
      }

      const response = await fetch(`${apiBase}/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Registrasi gagal.");
      }

      router.push("/login");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-3xl bg-white p-8 shadow-xl shadow-orange-100/60">
        <h2 className="text-2xl font-semibold">Register</h2>
        <p className="text-sm text-slate-500">
          Isilah data pribadi Anda dengan lengkap untuk membuat akun baru.
        </p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm">
            Nama
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="text"
              name="name"
              placeholder="Nama lengkap"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label className="grid gap-2 text-sm">
            Username
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="text"
              name="username"
              placeholder="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </label>
          <label className="grid gap-2 text-sm">
            Email
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="email"
              name="email"
              placeholder="nama@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="grid gap-2 text-sm">
            Phone (opsional)
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="tel"
              name="phone"
              placeholder="0812xxxx"
              value={form.phone}
              onChange={handleChange}
            />
          </label>
          <label className="grid gap-2 text-sm">
            Password
            <input
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
              type="password"
              name="password"
              placeholder="Minimal 10 karakter, ada simbol"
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
            {loading ? "Registering Account..." : "Register"}
          </button>
        </form>
      </div>
      <div className="flex flex-col justify-center gap-6">
        <h1 className="text-4xl leading-tight sm:text-5xl">
          Registrasi akun baru.
        </h1>
        <p className="text-slate-600 text-lg">
          Ketentuan password: minimal 10 karakter, ada huruf besar, huruf kecil, angka, dan simbol.
        </p>
      </div>
    </section>
  );
}