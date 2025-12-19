/**
 * Konwertuje tekst na slug (kebab-case)
 * @example "Core Web Vitals" → "core-web-vitals"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // spacje → myślniki
    .replace(/[^\w-]+/g, '') // usuń znaki specjalne
    .replace(/--+/g, '-') // podwójne myślniki → pojedyncze
    .replace(/^-+/, '') // usuń myślniki z początku
    .replace(/-+$/, '') // usuń myślniki z końca
}

/**
 * Konwertuje slug na display name (Title Case)
 * @example "core-web-vitals" → "Core Web Vitals"
 */
export function unslugify(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
