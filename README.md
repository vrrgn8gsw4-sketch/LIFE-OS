# LIFE OS V3.3.9 — Global Black Glass + iOS Input Fix

This is a complete root package for the existing LIFE OS GitHub Pages app. It applies the neutral glossy-black visual system across the app while preserving the existing page layouts, category colors, gold accents, navigation behavior, Orbit mark, and task/goal logic.

## Global changes
- Replaces blue-tinted dark surfaces with neutral glossy black and restrained highlights.
- Keeps category accents, progress rings, selected states, and gold controls intact.
- Sets text-entry controls to 16px across dynamically generated forms to prevent automatic focus zoom in iOS Safari.
- Preserves the existing local data key: `lifeos_v1_data`.
- Bumps the service-worker cache and PWA release version to 3.3.9.

## Files
- `index.html` — application
- `manifest.webmanifest` — PWA manifest
- `sw.js` — offline app-shell cache
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — app icons

## Publish
1. Keep a backup of the current repository files.
2. Replace the matching files in the repository root with these files.
3. Keep GitHub Pages on the same branch and root directory.
4. Open the existing site in Safari while online, refresh, then close and reopen the installed app if needed.

Do not clear Safari website data. The app continues to use the existing `lifeos_v1_data` localStorage key and the same site origin.


## V3.4.1 task disclosure polish
- Replaces the plain text expand/collapse glyph with a restrained circular glossy-black chevron control.
- Adds a smooth 180-degree state transition, tactile press feedback, accessible labels, and visible keyboard focus.
- Keeps task expansion behavior, progress bars, and task data unchanged.
