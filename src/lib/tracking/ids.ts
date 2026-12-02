export const MAX_IDS = 5;

/**
 * Splits "PO-1, PO-2; PO-3" into clean, upper-cased, de-duplicated ids (max MAX_IDS).
 * Only commas, semicolons and new lines separate ids, because bill of lading numbers contain spaces.
 */
export function parseIds(raw: string | undefined | null): string[] {
  if (!raw) return [];
  const ids = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim().replace(/\s+/g, " "))
    .filter((s) => /^[A-Za-z0-9][A-Za-z0-9 \-/.]{2,39}$/.test(s));
  return [...new Set(ids.map((s) => s.toUpperCase()))].slice(0, MAX_IDS);
}
