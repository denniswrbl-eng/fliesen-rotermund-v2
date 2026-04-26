import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with proper conflict resolution.
 * Standard helper for component variants (shadcn-style).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
