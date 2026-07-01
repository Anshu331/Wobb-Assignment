import { memo, useCallback } from "react";
import { Check, Plus } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { useListStore } from "@/store/useListStore";
import { Button } from "@/components/ui/Button";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  onResult?: (result: "added" | "duplicate" | "removed") => void;
  size?: "sm" | "md";
  className?: string;
}

export const AddToListButton = memo(function AddToListButton({
  profile,
  platform,
  onResult,
  size = "md",
  className = "",
}: AddToListButtonProps) {
  const addProfile = useListStore((s) => s.addProfile);
  const removeProfile = useListStore((s) => s.removeProfile);
  const isInList = useListStore((s) => s.isInList(profile.user_id, platform));

  const handleClick = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();
      event.preventDefault();

      if (isInList) {
        removeProfile(profile.user_id, platform);
        onResult?.("removed");
        return;
      }

      const result = addProfile(profile, platform);
      onResult?.(result);
    },
    [addProfile, removeProfile, isInList, onResult, platform, profile]
  );

  return (
    <Button
      variant={isInList ? "secondary" : "primary"}
      size={size}
      onClick={handleClick}
      className={className}
      aria-label={
        isInList
          ? `Remove @${profile.username} from list`
          : `Add @${profile.username} to list`
      }
    >
      {isInList ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          In List
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add to List
        </>
      )}
    </Button>
  );
});
