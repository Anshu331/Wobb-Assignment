import { useCallback } from "react";
import { Link } from "react-router-dom";
import { ListX } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SavedListItem } from "@/components/SavedListItem";
import { Button } from "@/components/ui/Button";
import { useListStore } from "@/store/useListStore";
import { useToastStore } from "@/store/useToastStore";

export function SavedListPage() {
  const profiles = useListStore((s) => s.profiles);
  const removeProfile = useListStore((s) => s.removeProfile);
  const clearList = useListStore((s) => s.clearList);
  const showToast = useToastStore((s) => s.showToast);

  const handleRemove = useCallback(
    (userId: string, platform: Parameters<typeof removeProfile>[1]) => {
      const profile = profiles.find(
        (p) => p.user_id === userId && p.platform === platform
      );
      removeProfile(userId, platform);
      if (profile) {
        showToast(`@${profile.username} removed from your list`, "info");
      }
    },
    [profiles, removeProfile, showToast]
  );

  const handleClear = useCallback(() => {
    clearList();
    showToast("Your list has been cleared", "info");
  }, [clearList, showToast]);

  return (
    <Layout
      title="My List"
      subtitle={
        profiles.length > 0
          ? `${profiles.length} profile${profiles.length === 1 ? "" : "s"} saved. Remove any you no longer need.`
          : "Profiles you add will appear here and persist across sessions."
      }
    >
      {profiles.length > 0 && (
        <div className="mb-6 flex justify-end">
          <Button variant="ghost" size="sm" onClick={handleClear}>
            Clear all
          </Button>
        </div>
      )}

      {profiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] py-20 text-center">
          <ListX className="h-12 w-12 text-[var(--text)]/40 mb-4" aria-hidden="true" />
          <p className="text-lg font-medium text-[var(--text-h)]">
            Your list is empty
          </p>
          <p className="mt-2 max-w-sm text-sm text-[var(--text)]">
            Browse influencers on the Discover page and click &quot;Add to List&quot; to
            save profiles here.
          </p>
          <Link to="/" className="mt-6">
            <Button>Browse Influencers</Button>
          </Link>
        </div>
      ) : (
        <ul className="grid gap-3" role="list">
          {profiles.map((profile) => (
            <li key={`${profile.platform}-${profile.user_id}`}>
              <SavedListItem profile={profile} onRemove={handleRemove} />
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
