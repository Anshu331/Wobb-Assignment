import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;

  return (
    <BadgeCheck
      className="inline h-4 w-4 text-sky-500 ml-1 shrink-0"
      aria-label="Verified account"
    />
  );
}
