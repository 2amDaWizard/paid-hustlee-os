# Strategy Scale v5 — preview setup

**Status: Design-review candidate. Do not publish to production before the real application is visually and functionally tested.**

## Easiest way to review from your existing v4-preview pull request

1. In GitHub, switch to your existing `v4-preview` branch (NOT `main`).
2. Download `STRATEGY_SCALE_v5_CLEANOS_DESIGN_PATCH.zip`, extract it, and upload the extracted files to the repository root. Preserve the `src/` and `tests/` folders.
3. Commit to `v4-preview`. The existing pull request should update automatically.
4. Netlify should rebuild the Deploy Preview. Continue using the **Deploy Preview** URL only; do not click Merge or Publish deploy yet.
5. Keep the Netlify Deploy Preview Supabase variables empty or pointed at a separate test Supabase project. Check that the preview says browser-only before entering fake records.
6. Go to Settings → Appearance. Try Light / Dark / System, choose a preset, use the color picker, reload, and Reset.
7. Check Home, Clients & Projects, a Project Hub, Sales, Tasks, Finances, Settings, mobile navigation, plus a few normal workflows using **fake data**. Report any mismatch before considering a live merge.

## If your repository has moved forward

Do not replace your current `main` branch with the full source ZIP. Compare the patch against the current source, make a new review branch, and apply only compatible changes.

## What was verified here

- 46 out of 46 available tests passed (non-database tests, including the new appearance tests).
- 31 source modules parsed with the TypeScript compiler without syntax errors.
- New CSS parsed successfully (274 top-level rules).
- Existing source prebuild structure validation passed.
- Dependency installation timed out in this environment, so full production build, mounted UI tests and database tests were **not** independently rerun.

The app's declared Node version is Node 24; use a Node 24 build environment (Netlify/GitHub CI) for the actual build.

**Backend note:** No SQL migration or data import is required for this visual update. Existing client/project/lead data remains in your original Supabase project.
