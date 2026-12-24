// The visitor's own lookups, newest first. Pure functions; src/io/store.js does the saving.

export const HISTORY_LIMIT = 20;

const isEntry = (entry) =>
  Boolean(entry) &&
  (entry.engine === 'b2b' || entry.engine === 'shopify') &&
  typeof entry.savedAt === 'string' &&
  !Number.isNaN(Date.parse(entry.savedAt)) &&
  Boolean(entry.record) &&
  typeof entry.record.domain === 'string';

export const entryKey = (entry) => `${entry.engine}:${entry.record.domain}`;

export function cleanHistory(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value
    .filter((entry) => isEntry(entry) && !seen.has(entryKey(entry)) && seen.add(entryKey(entry)))
    .slice(0, HISTORY_LIMIT);
}

export function addEntry(history, entry) {
  return cleanHistory([entry, ...history]);
}

/** Puts removed entries back. A domain that was looked up again since then keeps its newer record. */
export function restoreEntries(history, removed) {
  const byNewest = (a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt);
  return cleanHistory([...history, ...removed].sort(byNewest));
}

/** The removed entries that an undo would still bring back. */
export function stillRemoved(history, removed) {
  const keys = new Set(history.map(entryKey));
  return removed.filter((entry) => !keys.has(entryKey(entry)));
}
