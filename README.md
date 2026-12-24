# LIFE OS V3.2 — Black Liquid

A personal, iPhone-first Progressive Web App (PWA).

## Package files

Keep all files together in the same published directory:

- `index.html` — application
- `manifest.webmanifest` — install metadata
- `sw.js` — offline cache and app shell
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — app icons

## Publish to the existing GitHub Pages site

1. Back up the current app data: **Settings → Backup & Export → Download Backup**.
2. Unzip this package.
3. Replace the matching app files in the root of the existing `LIFE-OS` repository with the files from the ZIP. Keep the files together at the repository root; do not upload the ZIP itself as the website.
4. Keep GitHub Pages pointed at the same branch and root directory as before, then commit and push the changes.
5. Open the existing Pages URL in Safari while online so the new assets and service worker can update.
6. If LIFE OS is already installed, close it fully and reopen it while online once. If the old version remains, open the site in Safari and refresh again.

The existing `lifeos_v1_data` browser storage key is preserved, so data under the same website origin remains available. Keep the same domain and repository path. Export a backup before changing either.

## Install on iPhone

1. Open the published URL in Safari.
2. Tap **Share** → **Add to Home Screen**.
3. Launch LIFE OS from its Home Screen icon.

## Data and privacy

Tasks, goals, logs, files, points, and appearance settings are stored locally in the browser on this device. This build has no account, cloud database, or automatic cross-device sync. Export JSON backups regularly, especially before clearing website data or changing devices. Restore using **Settings → Backup & Export → Choose backup file**.

## Included behavior

- Home dashboard with Today Progress and four domain widgets.
- Daily tasks, weekday schedules, deadlines, subtasks, task/subtask notes, and touch reordering.
- Goal tracking, linked tasks/logs, progress history, and permanent Goals Achieved history.
- Points and a configurable daily streak target.
- Files and Logs grouped by the same four Home domains.
- Dark/light appearance and five accent colors.
- Service-worker caching for offline app-shell loading after the site has first been opened online.

The calendar button is currently a placeholder for a later calendar view.

## Validation notes

The app and service-worker JavaScript passed syntax checks. Browser interaction tests passed for task and subtask completion, points, goals, linked tasks/logs, files, category filters, goal history, editing, backup export/restore, and legacy data migration. Touch reorder logic passed a mobile-sized browser test. Layout checks at common phone and tablet widths found no horizontal overflow.

A physical iPhone/Safari session was not available here, so the final add-to-Home-Screen, on-device rendering, and offline behavior still need confirmation on the target iPhone. Small pixel differences can vary with iOS version, browser chrome, font rendering, and viewport size.

**Version:** 3.2.0
