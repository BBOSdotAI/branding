/** The caller's class goes last. It wins through CSS layers, not through its place in the string. */
export const classNames = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ')
