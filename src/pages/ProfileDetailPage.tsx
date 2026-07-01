import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { AddToListButton } from "@/components/AddToListButton";
import type { FullUserProfile, ProfileLoadResult } from "@/types";
import {
  formatEngagementRate,
  formatEngagements,
  formatFollowers,
} from "@/utils/formatters";
import { getPlatformLabel, parsePlatform } from "@/utils/dataHelpers";
import { loadProfile } from "@/utils/profileLoader";
import { useToastStore } from "@/store/useToastStore";

interface StatCardProps {
  label: string;
  value: string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)]/50 p-4 text-left">
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--text)]">
        {label}
      </dt>
      <dd className="mt-1 text-lg font-semibold text-[var(--text-h)]">{value}</dd>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-6 max-w-3xl">
      <div className="flex gap-6">
        <div className="h-28 w-28 rounded-full bg-[var(--code-bg)]" />
        <div className="flex-1 space-y-3">
          <div className="h-6 w-48 rounded bg-[var(--code-bg)]" />
          <div className="h-4 w-32 rounded bg-[var(--code-bg)]" />
          <div className="h-16 w-full rounded bg-[var(--code-bg)]" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 rounded-xl bg-[var(--code-bg)]" />
        ))}
      </div>
    </div>
  );
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = parsePlatform(searchParams.get("platform"));
  const showToast = useToastStore((s) => s.showToast);

  const [profileResult, setProfileResult] = useState<ProfileLoadResult | null>(
    null
  );
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [fetchErrorFor, setFetchErrorFor] = useState<string | null>(null);

  const requestKey = `${username ?? ""}:${platform}`;

  useEffect(() => {
    if (!username) return;

    let cancelled = false;

    loadProfile(username, platform)
      .then((result) => {
        if (cancelled) return;
        setLoadedKey(requestKey);
        if (!result) {
          setFetchErrorFor(requestKey);
          setProfileResult(null);
        } else {
          setFetchErrorFor(null);
          setProfileResult(result);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedKey(requestKey);
          setFetchErrorFor(requestKey);
          setProfileResult(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [username, platform, requestKey]);

  const loading = Boolean(username) && loadedKey !== requestKey;
  const error = fetchErrorFor === requestKey;
  const activeProfile =
    loadedKey === requestKey && !error ? profileResult : null;

  const handleAddResult = useCallback(
    (result: "added" | "duplicate" | "removed") => {
      if (!username) return;
      if (result === "added") {
        showToast(`@${username} added to your list`, "success");
      } else if (result === "duplicate") {
        showToast(`@${username} is already in your list`, "info");
      } else {
        showToast(`@${username} removed from your list`, "info");
      }
    },
    [showToast, username]
  );

  if (!username) {
    return (
      <Layout title="Profile not found">
        <p className="text-[var(--text)]">Invalid profile URL.</p>
        <Link to="/" className="mt-4 inline-block text-[var(--accent)] hover:underline">
          Back to search
        </Link>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout title={`@${username}`}>
        <ProfileSkeleton />
      </Layout>
    );
  }

  if (error || !activeProfile) {
    return (
      <Layout title={`@${username}`}>
        <p className="text-red-600 dark:text-red-400 mb-4">
          Could not load profile details for @{username}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to search
        </Link>
      </Layout>
    );
  }

  const user: FullUserProfile = activeProfile.data.data.user_profile;

  return (
    <Layout title={user.fullname}>
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--text)] hover:text-[var(--text-h)] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to search
      </Link>

      <div className="max-w-3xl text-left">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <img
            src={user.picture}
            alt={`${user.fullname}'s profile picture`}
            className="h-28 w-28 shrink-0 rounded-full border-4 border-[var(--border)] object-cover shadow-md"
          />

          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-semibold text-[var(--text-h)]">
              @{user.username}
              <VerifiedBadge verified={user.is_verified} />
            </h2>
            <p className="text-[var(--text)]">{user.fullname}</p>
            <p className="mt-1 text-sm text-[var(--text)]">
              Platform: {getPlatformLabel(platform)}
            </p>

            {user.description && (
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-h)]/80">
                {user.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <AddToListButton
                profile={user}
                platform={platform}
                onResult={handleAddResult}
              />
              {user.url && (
                <a
                  href={user.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] hover:bg-[var(--code-bg)] transition-colors"
                >
                  View on platform
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Followers" value={formatFollowers(user.followers)} />
          <StatCard
            label="Engagement Rate"
            value={formatEngagementRate(user.engagement_rate)}
          />
          {user.posts_count !== undefined && (
            <StatCard
              label="Posts"
              value={user.posts_count.toLocaleString()}
            />
          )}
          {user.avg_likes !== undefined && (
            <StatCard label="Avg Likes" value={formatFollowers(user.avg_likes)} />
          )}
          {user.avg_comments !== undefined && (
            <StatCard
              label="Avg Comments"
              value={user.avg_comments.toLocaleString()}
            />
          )}
          {user.avg_views !== undefined && user.avg_views > 0 && (
            <StatCard label="Avg Views" value={formatFollowers(user.avg_views)} />
          )}
          {user.engagements !== undefined && (
            <StatCard
              label="Engagements"
              value={formatEngagements(user.engagements)}
            />
          )}
        </dl>
      </div>
    </Layout>
  );
}
