# Specification

## Summary
**Goal:** Publish a single user-provided file as a publicly accessible static download on the existing website, with a clear UI link to it.

**Planned changes:**
- Add the provided file to the frontend public/static directory so it’s served directly by the site at a stable HTTPS URL on the same domain.
- Normalize the filename (if needed) to a URL-safe version while keeping the file content unchanged.
- Add a visible English link in the site UI (e.g., footer Quick Links/Contact) pointing to the file URL, opening in the same tab.
- If the file is not present in the repo at build time, do not show a broken link; instead display a clear message on the Contact page that the file cannot be published until it is provided.

**User-visible outcome:** Visitors can click a clearly labeled link on the site to open/download the published file; if the file hasn’t been provided yet, they see an explanatory message instead of a broken download.
