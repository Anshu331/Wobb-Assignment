import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  id?: string;
}

export function SearchBar({ value, onChange, id = "search-input" }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text)]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by username or name..."
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-[var(--text-h)] placeholder:text-[var(--text)]/60 focus:border-[var(--accent-border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-border)]/40"
        aria-label="Search influencers"
      />
    </div>
  );
}
