# Specification

## Summary
**Goal:** Remove the girl’s photo from the Home page hero section and stop using it as the Home page social preview image.

**Planned changes:**
- Update the Home page hero section to no longer render the image at `/assets/generated/DSC002841-removebg-preview-7.png`, and adjust the layout so it remains responsive and visually balanced without an empty/broken column.
- Remove any hero-section alt text or visible content that references the removed photo.
- Update the Home page SEO configuration so it no longer sets/passes `ogImage="/assets/generated/DSC002841-removebg-preview-7.png"` while keeping existing title/description/keywords unchanged.

**User-visible outcome:** The Home page hero no longer shows the girl’s image and the page layout remains clean on mobile/desktop; sharing the Home page no longer uses that image as the social preview.
