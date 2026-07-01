import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { List, Search } from "lucide-react";
import { useListStore } from "@/store/useListStore";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { useToastStore } from "@/store/useToastStore";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function Layout({ children, title, subtitle }: LayoutProps) {
  const location = useLocation();
  const listCount = useListStore((s) => s.profiles.length);
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  const isSearch = location.pathname === "/";
  const isList = location.pathname === "/list";

  return (
    <div className="min-h-svh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--text-h)] hover:opacity-80 transition-opacity"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-purple-600 text-white text-sm font-bold">
              W
            </span>
            <span className="font-semibold text-lg hidden sm:inline">
              Influencer Search
            </span>
          </Link>

          <nav className="flex items-center gap-2" aria-label="Main navigation">
            <Link
              to="/"
              className={[
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isSearch
                  ? "bg-[var(--accent-bg)] text-[var(--text-h)]"
                  : "text-[var(--text)] hover:bg-[var(--code-bg)]",
              ].join(" ")}
              aria-current={isSearch ? "page" : undefined}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Discover</span>
            </Link>
            <Link
              to="/list"
              className={[
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isList
                  ? "bg-[var(--accent-bg)] text-[var(--text-h)]"
                  : "text-[var(--text)] hover:bg-[var(--code-bg)]",
              ].join(" ")}
              aria-current={isList ? "page" : undefined}
            >
              <List className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">My List</span>
              {listCount > 0 && (
                <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1.5 text-xs font-semibold text-white">
                  {listCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        {(title || subtitle) && (
          <div className="mb-8 text-left">
            {title && (
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-h)]">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-2 text-[var(--text)] max-w-2xl">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </main>

      <footer className="border-t border-[var(--border)] py-6 text-center text-sm text-[var(--text)]">
        Wobb Assignment — Influencer Discovery
      </footer>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
