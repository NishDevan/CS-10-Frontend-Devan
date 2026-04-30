"use client";

import { useEffect, useState } from "react";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export default function TransactionsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Kamu harus login dulu.");
        }

        const response = await fetch(`${apiBase}/user/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Gagal ambil data transaksi.");
        }

        setItems(data.payload || []);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <section className="grid gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl">Riwayat Transaksi</h1>
        <p className="text-slate-600 text-lg">
          Total transaksi: <span className="font-semibold">{items.length}</span>
        </p>
      </header>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Loading the data...
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {!loading && !error ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((trx) => (
            <article
              key={trx.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-orange-100/40"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">Transaksi #{trx.id}</h3>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {trx.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-500">
                Item ID: {trx.item_id}
              </p>
              <p className="text-sm text-slate-500">
                Quantity: {trx.quantity}
              </p>
              <p className="mt-2 text-xl font-semibold">
                Rp {Number(trx.total).toLocaleString("id-ID")}
              </p>
              {trx.description ? (
                <p className="mt-3 text-sm text-slate-600">
                  {trx.description}
                </p>
              ) : null}
              <p className="mt-4 text-xs text-slate-400">
                {new Date(trx.created_at).toLocaleString("id-ID")}
              </p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}