/** The pages to show, always seven places for a long list, so that nothing moves under the pointer. null is a gap. */
export function pageNumbers(page: number, count: number): (number | null)[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)
  if (count <= 7) return range(1, count)
  if (page <= 4) return [...range(1, 5), null, count]
  if (page >= count - 3) return [1, null, ...range(count - 4, count)]
  return [1, null, page - 1, page, page + 1, null, count]
}
