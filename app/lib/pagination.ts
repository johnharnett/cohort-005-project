/**
 * How many pages a list of `total` items needs when each page shows
 * `perPage` items. An empty list still has one (empty) page.
 */
export function pageCount(total: number, perPage: number): number {
  if (total === 0) return 1;
  return Math.floor(total / perPage);
}
