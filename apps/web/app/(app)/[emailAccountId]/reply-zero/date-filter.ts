import { subDays } from "date-fns/subDays";
import { subMonths } from "date-fns/subMonths";

export type TimeRange = "all" | "3d" | "1w" | "2w" | "1m";

export function getDateFilter(timeRange: TimeRange) {
  if (timeRange === "all") {
    return undefined;
  }

  // Preserve original millisecond values and comments.
  const RANGE_MS: { [K in Exclude<TimeRange, "all">]: number } = {
    "3d": 259200000, // 3 * 24 * 60 * 60 * 1000
    "1w": 604800000, // 7 * 24 * 60 * 60 * 1000
    "2w": 1209600000, // 14 * 24 * 60 * 60 * 1000
    "1m": 2592000000, // 30 * 24 * 60 * 60 * 1000
  };

  const now = Date.now();
  const ms = RANGE_MS[timeRange as Exclude<TimeRange, "all">];

  return { lte: new Date(now - ms) };
}
