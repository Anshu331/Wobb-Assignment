import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { formatFollowersLabel } from "@/utils/formatters";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { AddToListButton } from "@/components/AddToListButton";
import { useToastStore } from "@/store/useToastStore";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  platform,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const showToast = useToastStore((s) => s.showToast);

  const handleNavigate = useCallback(() => {
    navigate(`/profile/${profile.username}?platform=${platform}`);
  }, [navigate, profile.username, platform]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleNavigate();
      }
    },
    [handleNavigate]
  );

  const handleAddResult = useCallback(
    (result: "added" | "duplicate" | "removed") => {
      if (result === "added") {
        showToast(`@${profile.username} added to your list`, "success");
      } else if (result === "duplicate") {
        showToast(`@${profile.username} is already in your list`, "info");
      } else {
        showToast(`@${profile.username} removed from your list`, "info");
      }
    },
    [profile.username, showToast]
  );

  return (
    <article
      className="group flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 shadow-sm transition-all hover:border-[var(--accent-border)] hover:shadow-md cursor-pointer"
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="link"
      aria-label={`View profile for @${profile.username}`}
    >
      <img
        src={profile.picture}
        alt={`${profile.fullname}'s profile picture`}
        className="h-14 w-14 shrink-0 rounded-full border-2 border-[var(--border)] object-cover"
        loading="lazy"
      />

      <div className="min-w-0 flex-1 text-left">
        <div className="flex items-center gap-1 font-semibold text-[var(--text-h)]">
          <span className="truncate">@{profile.username}</span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <p className="truncate text-sm text-[var(--text)]">{profile.fullname}</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-[var(--text)]">
          <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {formatFollowersLabel(profile.followers)}
        </p>
      </div>

      <div className="shrink-0 sm:ml-auto" onClick={(e) => e.stopPropagation()}>
        <AddToListButton
          profile={profile}
          platform={platform}
          size="sm"
          onResult={handleAddResult}
        />
      </div>
    </article>
  );
});
