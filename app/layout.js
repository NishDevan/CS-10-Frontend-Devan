import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "SBD8 Marketplace",
  description: "Frontend for items, login, and register",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Netlab Marketplace
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium">
              <Link className="hover:text-orange-600 transition-colors" href="/items">
                Inventory
              </Link>
              <Link className="hover:text-orange-600 transition-colors" href="/transactions">
                Transactions
              </Link>
              <Link className="hover:text-orange-600 transition-colors" href="/login">
                Login
              </Link>
              <Link className="hover:text-orange-600 transition-colors" href="/register">
                Register
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
