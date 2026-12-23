/** Joins class names, skipping anything that isn't a non-empty string. */
export function cn(...classes: unknown[]) {
  return classes.filter((c): c is string => typeof c === "string" && c.length > 0).join(" ");
}

/** Estimated reading time in minutes for a block of text. */
export function readingTimeMinutes(text: string, wordsPerMinute = 225) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

/** URL-safe slug from a heading. */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
