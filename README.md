# LIFE OS V3.3 — Design Preview Build

This is an isolated visual test build for the existing GitHub Pages site. It does **not** replace the live V3.2 app.

## Publish safely in a preview folder

1. Keep the current V3.2 app and repository root unchanged.
2. In the existing `LIFE-OS` repository, create a folder named `preview`.
3. Upload the contents of this ZIP (the eight app files) into that `preview` folder, not the repository root.
4. Open `https://vrng8gsw4-sketch.github.io/LIFE-OS/preview/` in Safari.
5. Refresh once while online. The preview has its own service-worker scope and its own local data key.

## Data safety

On the first open, the preview copies the current `lifeos_v1_data` into a separate key named `lifeos_v3_3_preview_data`. Further test changes are stored only in that preview key. The existing V3.2 app and its data remain unchanged. Do not use this preview for permanent daily records.

When the design is approved, a separate root deployment package will be prepared to use the original `lifeos_v1_data` key. Until then, do not replace the repository root files.

## What is included

- Refined Home dashboard and compact four-widget layout.
- Updated Tasks list, category markers, task favorites, task filters, and Add Task sheet.
- Goals list and single-scroll Goal Details with target date, progress history, linked tasks/logs, and notes.
- Stats Overview / Goals / History tabs.
- Data, Settings, Appearance, and Backup visual refinements.
- Existing task, goal, points, streak, logs, files, and backup workflows retained.

**Version:** 3.3.0 design preview
