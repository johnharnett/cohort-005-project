// An empty list still renders one (empty) page, so the pager never shows "page 1 of 0".
export function pageCount(total: number, perPage: number): number {
  if (total === 0) return 1;
  return Math.ceil(total / perPage);
}
