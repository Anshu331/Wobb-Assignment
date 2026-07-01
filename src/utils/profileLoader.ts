import type { Platform, ProfileDetailResponse, ProfileLoadResult } from "@/types";
import { findProfileInSearch } from "@/utils/dataHelpers";

const profileModules = import.meta.glob<ProfileDetailResponse>(
  "../assets/data/profiles/*.json"
);

function findProfileJsonLoader(username: string) {
  const exactPath = `../assets/data/profiles/${username}.json`;
  if (profileModules[exactPath]) {
    return profileModules[exactPath];
  }

  const normalizedUsername = username.toLowerCase();
  const match = Object.entries(profileModules).find(([path]) =>
    path.toLowerCase().endsWith(`/${normalizedUsername}.json`)
  );

  return match?.[1];
}

function toProfileResponse(
  profile: ProfileDetailResponse["data"]["user_profile"]
): ProfileDetailResponse {
  return {
    data: {
      success: true,
      user_profile: profile,
    },
  };
}

export async function loadProfile(
  username: string,
  platform: Platform
): Promise<ProfileLoadResult | null> {
  const loader = findProfileJsonLoader(username);

  if (loader) {
    const result = await loader();
    const data =
      (result as { default?: ProfileDetailResponse }).default ?? result;

    return {
      data: data as ProfileDetailResponse,
      source: "detail",
    };
  }

  const summary = findProfileInSearch(username, platform);
  if (!summary) {
    return null;
  }

  return {
    data: toProfileResponse(summary),
    source: "search",
  };
}

/** @deprecated Use loadProfile instead */
export async function loadProfileByUsername(
  username: string
): Promise<ProfileDetailResponse | null> {
  const result = await loadProfile(username, "instagram");
  return result?.data ?? null;
}
