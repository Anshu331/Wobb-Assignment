import { memo } from "react";
import { Users } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "@/components/ProfileCard";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
}

export const ProfileList = memo(function ProfileList({
  profiles,
  platform,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] py-16 text-center">
        <Users className="h-10 w-10 text-[var(--text)]/40 mb-3" aria-hidden="true" />
        <p className="text-[var(--text-h)] font-medium">No profiles found</p>
        <p className="mt-1 text-sm text-[var(--text)]">
          Try adjusting your search or switching platforms
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2" role="list">
      {profiles.map((profile) => (
        <li key={`${platform}-${profile.user_id}`}>
          <ProfileCard profile={profile} platform={platform} />
        </li>
      ))}
    </ul>
  );
});
