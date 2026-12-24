# LIFE OS V3.3.1 — Home refinement build

This package contains the complete app-root files for the existing LIFE OS GitHub Pages site. It includes the latest Home refinements: the outlined calendar icon, denser dashboard cards, larger progress rings, and the redesigned central Add control. The rest of the app and its data format are preserved.

## Files
- `index.html` — application
- `manifest.webmanifest` — install metadata
- `sw.js` — offline app-shell cache (cache version bumped for this release)
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — app icons

## Before publishing
1. Keep the current app files as a backup.
2. Replace the matching files in the root of the existing `LIFE-OS` GitHub repository with these files. Upload the files, not the ZIP.
3. Keep GitHub Pages on the same branch and root directory.
4. Open the existing Pages URL in Safari while online and refresh. If installed on the Home Screen, close the app fully and reopen it while online.

The app continues to use the existing `lifeos_v1_data` localStorage key. Keep the same site origin and repository path to retain locally stored data. Do not clear Safari website data. Export a backup before publishing if possible.

**Version:** 3.3.1 — Home refinement / review build.
