import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  const data = getSearchData(platform);
  return data.accounts.map((item) => item.account.user_profile);
}

export function findProfileInSearch(
  username: string,
  platform?: Platform
): UserProfileSummary | null {
  const platformsToSearch = platform ? [platform] : PLATFORMS;
  const normalizedUsername = username.toLowerCase();

  for (const currentPlatform of platformsToSearch) {
    const match = extractProfiles(currentPlatform).find(
      (profile) => profile.username.toLowerCase() === normalizedUsername
    );
    if (match) return match;
  }

  return null;
}

export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return profiles;

  return profiles.filter((profile) => {
    const matchUsername = profile.username.toLowerCase().includes(normalized);
    const matchFullname = profile.fullname.toLowerCase().includes(normalized);
    return matchUsername || matchFullname;
  });
}

export const PLATFORMS: Platform[] = ["instagram", "youtube", "tiktok"];

const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export function getPlatformLabel(platform: Platform): string {
  return PLATFORM_LABELS[platform];
}

export function parsePlatform(value: string | null): Platform {
  if (value && PLATFORMS.includes(value as Platform)) {
    return value as Platform;
  }
  return "instagram";
}

export const PLATFORM_COLORS: Record<Platform, string> = {
  instagram: "from-pink-500 to-purple-600",
  youtube: "from-red-500 to-red-700",
  tiktok: "from-gray-900 to-gray-700",
};
