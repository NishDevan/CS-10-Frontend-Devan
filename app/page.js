export default function Home() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col justify-center gap-6">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">
          Marketplace Backend Frontend
        </p>
        <h1 className="text-4xl leading-tight sm:text-5xl">
          Mengelola item dan autentikasi dengan tampilan yang bersih.
        </h1>
        <p className="text-muted text-lg">
          Login, register, dan lihat daftar barang yang dijual.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            href="/items"
          >
            Lihat Items
          </a>
          <a
            className="rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold hover:border-ink/30 transition hover:-translate-y-0.5"
            href="/login"
          >
            Login
          </a>
        </div>
      </div>
    </section>
  );
}
