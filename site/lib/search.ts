/** "Trạng thái" also matches "trang thai". */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('đ', 'd')

/** Every word of the query must be somewhere in the text. */
export const matchesSearch = (query: string, text: string) => fold(query).split(/\s+/).every((word) => fold(text).includes(word))
