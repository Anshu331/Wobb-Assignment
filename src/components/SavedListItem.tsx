import { memo } from "react";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import type { SavedProfile } from "@/types";
import { formatFollowersLabel } from "@/utils/formatters";
import { getPlatformLabel } from "@/utils/dataHelpers";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { Button } from "@/components/ui/Button";

interface SavedListItemProps {
  profile: SavedProfile;
  onRemove: (userId: string, platform: SavedProfile["platform"]) => void;
}

export const SavedListItem = memo(function SavedListItem({
  profile,
  onRemove,
}: SavedListItemProps) {
  return (
    <article className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 shadow-sm">
      <Link
        to={`/profile/${profile.username}?platform=${profile.platform}`}
        className="flex min-w-0 flex-1 items-center gap-4 text-left hover:opacity-80 transition-opacity"
      >
        <img
          src={profile.picture}
          alt={`${profile.fullname}'s profile picture`}
          className="h-12 w-12 shrink-0 rounded-full border border-[var(--border)] object-cover"
          loading="lazy"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1 font-semibold text-[var(--text-h)]">
            <span className="truncate">@{profile.username}</span>
            <VerifiedBadge verified={profile.is_verified} />
          </div>
          <p className="truncate text-sm text-[var(--text)]">{profile.fullname}</p>
          <p className="mt-0.5 text-xs text-[var(--text)]">
            {getPlatformLabel(profile.platform)} · {formatFollowersLabel(profile.followers)}
          </p>
        </div>
      </Link>

      <Button
        variant="danger"
        size="sm"
        onClick={() => onRemove(profile.user_id, profile.platform)}
        aria-label={`Remove @${profile.username} from list`}
        className="shrink-0"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Remove
      </Button>
    </article>
  );
});
