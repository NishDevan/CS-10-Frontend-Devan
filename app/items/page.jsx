"use client";

import { useEffect, useState } from "react";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${apiBase}/items`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Gagal mengambil data items.");
        }

        setItems(data.payload || []);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan.");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <section className="grid gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl">Daftar Barang Dijual</h1>
        <p className="text-slate-600 text-lg">
          Total item: <span className="font-semibold">{items.length}</span>
        </p>
      </header>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Loading Data...
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {!loading && !error ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-orange-100/40 transition hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  Stock {item.stock}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-500">Harga</p>
              <p className="text-2xl font-semibold">
                Rp {Number(item.price).toLocaleString("id-ID")}
              </p>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                <span>ID: {item.id}</span>
                <span className="rounded-full border border-slate-200 px-3 py-1">
                  Ready
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}