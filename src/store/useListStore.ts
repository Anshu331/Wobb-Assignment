import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, SavedProfile, UserProfileSummary } from "@/types";

interface ListState {
  profiles: SavedProfile[];
  addProfile: (
    profile: UserProfileSummary,
    platform: Platform
  ) => "added" | "duplicate";
  removeProfile: (userId: string, platform: Platform) => void;
  isInList: (userId: string, platform: Platform) => boolean;
  clearList: () => void;
}

function toSavedProfile(
  profile: UserProfileSummary,
  platform: Platform
): SavedProfile {
  return {
    user_id: profile.user_id,
    username: profile.username,
    fullname: profile.fullname,
    picture: profile.picture,
    platform,
    is_verified: profile.is_verified,
    followers: profile.followers,
    addedAt: Date.now(),
  };
}

export const useListStore = create<ListState>()(
  persist(
    (set, get) => ({
      profiles: [],

      addProfile: (profile, platform) => {
        const exists = get().profiles.some(
          (p) => p.user_id === profile.user_id && p.platform === platform
        );
        if (exists) return "duplicate";

        set((state) => ({
          profiles: [...state.profiles, toSavedProfile(profile, platform)],
        }));
        return "added";
      },

      removeProfile: (userId, platform) => {
        set((state) => ({
          profiles: state.profiles.filter(
            (p) => !(p.user_id === userId && p.platform === platform)
          ),
        }));
      },

      isInList: (userId, platform) =>
        get().profiles.some(
          (p) => p.user_id === userId && p.platform === platform
        ),

      clearList: () => set({ profiles: [] }),
    }),
    {
      name: "wobb-saved-profiles",
    }
  )
);
