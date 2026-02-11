# Specification

## Summary
**Goal:** Finalize App Market listing metadata and improve Google indexing readiness without changing existing site functionality.

**Planned changes:**
- Add a single, reusable frontend source-of-truth file for App Market listing metadata containing the approved one-sentence public description (referenced from wherever needed without duplication).
- Serve a valid XML sitemap at `/sitemap.xml` containing absolute URLs for `/`, `/services`, `/about`, and `/contact`, built from `siteConfig.displayDomain`.
- Serve a `robots.txt` at `/robots.txt` that allows crawling and includes a `Sitemap:` directive pointing to the absolute `/sitemap.xml` URL built from `siteConfig.displayDomain`.
- Update canonical URL generation so canonical links and `og:url` use `siteConfig.displayDomain + pathname` and exclude query strings and hash fragments.
- Add a “Google Indexing Checklist” section to the Contact page with English step-by-step guidance for Google Search Console verification and sitemap submission, displaying `/google97dfc61df8af26fb.html` and the configured absolute sitemap URL.

**User-visible outcome:** The site exposes `/sitemap.xml` and `/robots.txt`, uses cleaner stable canonical URLs, and the Contact page includes clear instructions (with exact paths/URLs) to verify Search Console and submit the sitemap; App Market listing text is stored in a reusable single location.
