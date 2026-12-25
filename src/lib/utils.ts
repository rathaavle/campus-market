/**
 * Merges class name strings, filtering out falsy values.
 *
 * @example
 * cn("px-4", "py-2")            // "px-4 py-2"
 * cn("base", false && "skip")   // "base"
 * cn("a", undefined, "b")       // "a b"
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Converts an ISO 8601 date string to a human-readable relative string.
 *
 * Thresholds:
 * - < 60 seconds   → "just now"
 * - < 60 minutes   → "X minutes ago"  (1 minute minimum)
 * - < 24 hours     → "X hours ago"    (1 hour minimum)
 * - < 7 days       → "X days ago"     (1 day minimum)
 * - ≥ 7 days       → "X weeks ago"    (1 week minimum)
 *
 * @example
 * relativeDate(new Date(Date.now() - 30_000).toISOString())       // "just now"
 * relativeDate(new Date(Date.now() - 5 * 60_000).toISOString())   // "5 minutes ago"
 * relativeDate(new Date(Date.now() - 2 * 3600_000).toISOString()) // "2 hours ago"
 * relativeDate(new Date(Date.now() - 3 * 86400_000).toISOString()) // "3 days ago"
 * relativeDate(new Date(Date.now() - 14 * 86400_000).toISOString()) // "2 weeks ago"
 */
export function relativeDate(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffSeconds = Math.floor(diffMs / 1_000);
  const diffMinutes = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);
  const diffWeeks = Math.floor(diffMs / 604_800_000);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes < 60) return `${diffMinutes} ${diffMinutes === 1 ? "minute" : "minutes"} ago`;
  if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} ago`;
  if (diffDays < 7) return `${diffDays} ${diffDays === 1 ? "day" : "days"} ago`;
  return `${diffWeeks} ${diffWeeks === 1 ? "week" : "weeks"} ago`;
}
