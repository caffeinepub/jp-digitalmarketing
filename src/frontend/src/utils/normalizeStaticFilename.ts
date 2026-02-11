/**
 * Normalizes a filename to be safe for URLs and file systems.
 * 
 * Rules:
 * - Converts to lowercase
 * - Replaces spaces with hyphens
 * - Removes unsafe characters (keeps alphanumeric, hyphens, dots, underscores)
 * - Collapses multiple hyphens into one
 * - Trims leading/trailing hyphens
 * 
 * @param filename - The original filename to normalize
 * @returns A safe, URL-friendly filename
 * 
 * @example
 * normalizeStaticFilename('My File (1).pdf') // 'my-file-1.pdf'
 * normalizeStaticFilename('google verification.html') // 'google-verification.html'
 */
export function normalizeStaticFilename(filename: string): string {
  return filename
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-._]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}
