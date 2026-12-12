# Hesper web preview

This directory is the standalone React/Vite preview for GitHub Pages. It is separate from the native Capacitor app at the repository root.

- `src/main.tsx` starts the preview in Free and shows the reversible Free/Full switch to everyone. Switching modes is for testing and does not represent a purchase. The normal no-charge unlock still works.
- Free exposes Adult CPR and Safety. Scenario runs, Rapid-fire quiz and the other modules stay visible as Full in the Free view. Starting either activity requires Full; changing to Free closes the activity without carrying over an in-flight quiz or scenario.
- `src/private-store.ts` keeps one profile in memory for both views. Switching modes does not reset progress; reloading or closing the page does. There are no accounts or profile uploads. Do not import data from another host or put real tester data, access keys, or credentials in the repository.
- `src/module-plan.ts` uses the same ordered Parts for Train, Study, and completion. It keeps the core parts first and then adds the authored cases that match the questionnaire and selected country. Correct answers to matched cases count toward the current module without replacing any core answers. Editing a profile can change the current completion percentage without deleting saved answers.
- `src/PartTransition.tsx` opens only when advancing to a new planned part. It stays inside the lesson area below the progress bar, follows the active theme, and advances after 1.75 seconds or when the arrow is pressed. Reduced Motion skips the visual; the next part is still announced. Retries and single-part sessions do not get an interlude. Main tabs stay visible in module training; tapping a tab opens the existing leave confirmation before navigation, and Keep training retains the current item.
- `src/App.tsx`, `QuickTour.tsx`, `nav-motion.ts` and their styles contain the screen flow and motion. `cards.ts`, `*-training.ts`, `regional-training.ts` and `review.ts` contain the learning content, regional choices and source references. `territory.ts`, `territories.json`, `dispatch.json` and `EmergencyPanel.tsx` are the Safety lookup. Review wording and sourcing before changing first-aid guidance or images.
- `src/lesson-art.ts` and `src/question-art.ts` bind existing art to exact authored step or question text before localisation. The browser selects a 440px or 880px lossless WebP variant by pixel density, with tiny images supplied once and SVGs kept as vectors. Train and feedback request the visible illustration immediately; the first likely visible Study art is eager and lower art is lazy. Keep alternate text and the exact bindings. Checked-in variants are the build inputs; the native art pipeline is separate. UK infant choking chest thrusts are text-only in Pages lesson, Study and answer feedback because the old drawing did not show the two-thumb technique taught there. Neighbouring art remains unchanged.

For exact reproduction, use the [pinned source, behaviour contract and byte checks](../docs/reproduction/README.md).

## Run and verify

From the repository root with Node 22+: `npm ci`, `npm test`, `npm run dev:pages`. Build with `npm run build:pages`, and serve that build locally with `npm run preview:pages`. The built preview is `walkthrough/dist/`; relative asset paths are required for the `/hesper/` project URL.

Before publishing, check a narrow phone browser and desktop. Start in Free (only adult CPR open, Safety available), finish the tour, record a practice result, switch Full then Free and confirm the same progress. Open a Full-only topic, switch back to Free, and confirm the locked path. Try the no-charge unlock. Verify that a reload starts over, that Study motion and label fit work at 320px and 390px, that top-level tabs show only one moving pill on touch and keep a keyboard focus outline, and that reduced motion is instant. Tap both locked activities in Free, play a question in each in Full, then return to Free mid-question and check that neither can continue. Test the deployed project URL in a signed-out browser, including its image and font loads.

## Publish

Update the root README with each shipped change. Include what testers see, anything that affects progress or access, and the source and Pages revisions. Keep this guide in sync when setup, architecture, testing or release steps change.

`main` is the source branch; `gh-pages` holds only the generated site. In repository Settings → Pages, the publishing source is `gh-pages` / `(root)`. Build from the exact reviewed `main` commit, copy only the contents of `walkthrough/dist/` into a separate checkout of `gh-pages`, keep `.nojekyll`, remove obsolete generated assets, and commit and push normally. Do not force-push or publish profile exports. Verify the GitHub Pages deployment and the site before sharing the Pages URL, not the repository or a localhost link. If a deployment fails, check Actions and Settings → Pages, then use a new commit on `gh-pages` to restore the last verified build.

Pets heatstroke instructions and linked feedback teach immediate cooling followed by prompt vet advice and urgent transport, not a fixed cooling period.
