import { useCallback, useMemo, useState } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { extractProfiles, filterProfiles, getPlatformLabel } from "@/utils/dataHelpers";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");

  const allProfiles = useMemo(
    () => extractProfiles(platform),
    [platform]
  );

  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, searchQuery),
    [allProfiles, searchQuery]
  );

  const handlePlatformChange = useCallback((next: Platform) => {
    setPlatform(next);
    setSearchQuery("");
  }, []);

  return (
    <Layout
      title="Find Influencers"
      subtitle="Browse top creators across Instagram, YouTube, and TikTok. Add profiles to your list to compare later."
    >
      <PlatformFilter
        selected={platform}
        onChange={handlePlatformChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <p className="mb-4 text-left text-sm text-[var(--text)]" aria-live="polite">
        Showing <strong>{filteredProfiles.length}</strong> of{" "}
        <strong>{allProfiles.length}</strong> on{" "}
        {getPlatformLabel(platform)}
      </p>

      <ProfileList profiles={filteredProfiles} platform={platform} />
    </Layout>
  );
}
