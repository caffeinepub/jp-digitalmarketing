/**
 * Configuration for the published static download file.
 * This is the single source of truth for the Google verification file.
 */

export const publishedDownload = {
  // The public path to the file (relative to the site root)
  path: '/google97dfc61df8af26fb.html',
  
  // Human-friendly label for UI display
  label: 'Google Verification',
  
  // Description for accessibility and tooltips
  description: 'Google Search Console verification file',
} as const;
