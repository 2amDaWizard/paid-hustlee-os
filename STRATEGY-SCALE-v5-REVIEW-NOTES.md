# Strategy Scale v5 — CleanOS-inspired redesign candidate

## Scope

This update is built on the last **saved v4 Strategy Scale source**, not a verified export of the owner's current GitHub branch. Before uploading it, compare against the live repository. Do not overwrite newer features blindly.

The **CleanOS.zip** supplied by the owner was used as the visual/motion reference. Its published static frontend was inspected. The result adapts its restrained palette, Figtree typography, softly outlined floating sidebar, quiet surfaces, intentional whitespace, subtle hover movement and polished entrances to an agency CRM. It is not a copy of Framer's JS runtime or compiled page, and the original template's font files/assets are not included.

## Implementation

- `src/cleanos-v5.css` is the new centralized theme + motion layer after existing `src/styles.css`.
- `src/AppearanceSettings.tsx` provides **Settings → Appearance**, with light/dark/system modes, six presets, custom hex color picker, live UI preview and Reset.
- `src/useAppearance.ts` persists UI-only theme preferences to the current browser using `localStorage` key `strategy-scale-appearance-v1`, applies validated CSS variables to the root element and respects OS dark-mode changes.
- `src/appearance.ts` contains preset and validation/contrast helpers.
- `src/App.tsx` adds Appearance controls and a flowing Home ribbon, inspired by the uploaded template, and animated page entrance. Sidebar, project command center, kanban, tasks, popovers and other existing screens receive consistent visual overrides.
- `index.html` requests Figtree over Google Fonts, with robust system fallbacks. No font files are copied or included.
- `tests/appearance.test.mjs` verifies preference validation, contrast choices and reduced-motion handling.

## Preserved

Supabase URL/key handling, authentication, workspace types and migrations, client/project/lead/task workflows, finance logic, Stripe functions, automation functions, cloud sync, agreement file storage, backups and existing API endpoints remain from v4. No SQL migration is required for these visual changes. Previously functional modules remain available.

## Limitations and safeguards

- Theme preferences are **browser-specific** and are not synced between devices.
- This is a **design-review source candidate**, not production-certified. Validate the React build, layout on desktop/mobile, existing operational flows and connected Netlify/Supabase/Stripe integrations in a staging branch first.
- Browser preview should use a disconnected/no-key environment or isolated test Supabase, never real client data.
- Continue to retain the current live repository, data export and Supabase backup; do not merge or publish until the staged application has been tested.
- Do not upload the `.zip` directly to a GitHub code folder: unzip and preserve relative paths.

## Safe review process

1. Apply the **v5 design patch ZIP** to a new GitHub branch based on your current `main`. Resolve any differences rather than replacing unknown changes.
2. Open a pull request **without merging**. Use Netlify Deploy Preview configured not to connect to the live Supabase project.
3. Test Appearance (presets, custom accent, system/dark, refresh persistence); Home; Sales; Clients & Projects; Project Hub and agreements; Tasks; Finances; Settings; mobile and keyboard navigation.
4. Check Netlify build logs and errors. Only after owner approval, merge and deploy. No data import is necessary for a normal code-only upgrade.

## Support

If `npm ci` runs under a Node version below the project's declared Node 24 engine, use Node 24 for supported builds. A build passing in Node 24 and a real-browser visual review are prerequisites for claiming production-ready status.
