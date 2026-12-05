import { StudySpace } from "../types";

export const NAVY = "#1A1751";

export function getOccupancyPercent(space: StudySpace): number {
  return Math.round((space.occupied / space.seats) * 100);
}

export function getOccupancyColor(percent: number): string {
  if (percent < 50) return "#2E9B5B"; // green
  if (percent <= 80) return "#E39A12"; // amber
  return "#D64545"; // red
}

export function getOccupancyLabel(percent: number): string {
  if (percent < 50) return "Quiet";
  if (percent <= 80) return "Busy";
  return "Almost full";
}

export function hasOpenSlot(space: StudySpace): boolean {
  return space.slots.some((slot) => !space.bookedSlots.includes(slot));
}