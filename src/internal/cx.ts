/** Concatenates class names, dropping the empty ones (Vue's array-of-strings idiom). */
export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
