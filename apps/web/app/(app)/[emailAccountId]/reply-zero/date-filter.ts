import { subDays } from "date-fns/subDays";
import { subMonths } from "date-fns/subMonths";

export type TimeRange = "all" | "3d" | "1w" | "2w" | "1m";

export function getDateFilter(timeRange: TimeRange) {
  const now = new Date();

  // fast lookup for day-based ranges to avoid switch overhead
  const daysLookup: { [k in TimeRange]?: number } = {
    "3d": 3,
    "1w": 7,
    "2w": 14,
  };

  if (timeRange === "all") return undefined;

  if (timeRange === "1m") {
    return { lte: subMonths(now, 1) };
  }

  const days = daysLookup[timeRange];
  if (days !== undefined) {
    return { lte: subDays(now, days) };
  }

  // Fallback: preserve original behavior in case of unexpected value
  return undefined;
}
