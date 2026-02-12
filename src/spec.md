# Specification

## Summary
**Goal:** Add the user-uploaded founder photo(s) to the site and display a founder portrait with an English caption on the About page.

**Planned changes:**
- Add the two uploaded images to `frontend/public/assets/generated/` so they are publicly accessible at `/assets/generated/DSC002841-removebg-preview-3.png` and `/assets/generated/DSC002841-removebg-preview-4.png`.
- Update `frontend/src/pages/AboutPage.tsx` to use one of the uploaded images as the founder portrait and render a short English caption directly beneath it.
- Ensure the founder image stays within the existing 3:4 portrait container without overflow or distortion on mobile and desktop.

**User-visible outcome:** Visitors to the About page see an updated founder portrait (from the newly uploaded photo) with a short English description beneath it, and the image URLs are directly accessible under `/assets/generated/`.
