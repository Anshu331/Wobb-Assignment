import type { Platform } from "@/types";
import {
  PLATFORMS,
  PLATFORM_COLORS,
  getPlatformLabel,
} from "@/utils/dataHelpers";
import { SearchBar } from "@/components/SearchBar";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
}: PlatformFilterProps) {
  return (
    <div className="mb-8 space-y-5">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter by platform"
      >
        {PLATFORMS.map((platform) => {
          const isActive = selected === platform;
          return (
            <button
              key={platform}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(platform)}
              className={[
                "rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? `bg-gradient-to-r ${PLATFORM_COLORS[platform]} text-white shadow-md`
                  : "border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]",
              ].join(" ")}
            >
              {getPlatformLabel(platform)}
            </button>
          );
        })}
      </div>

      <SearchBar value={searchQuery} onChange={onSearchChange} />
    </div>
  );
}
