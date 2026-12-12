# Regenerate Hesper exactly

This is a reproduction contract, not a prompt to redesign Hesper. **Use the pinned files as executable specifications. Do not regenerate TypeScript, copy, answer choices, assets or layout by asking a model to approximate them.** The prose map explains what to preserve; the file inventory, the source itself, and the output hashes define what identical means.

## Locked reference

| Input or output | Exact reference |
| --- | --- |
| Application source | `ecdc26a9066f55aaf233b71c8ae7e93948542580` |
| GitHub Pages deployed tree | `57d444de1625e7e141b80b99c25e998980acb2fe` |
| Runtime used to build | Linux x64, Node `22.23.5`, npm `10.9.9` |
| Packages | Install with the source revision’s `package-lock.json` and `npm ci`; do not substitute versions. |
| Expected results | 866 verified source files, 162 exact Pages files, 82 exact native web files, 65 passing tests. |

This snapshot covers the Pages build through the in-session main tabs and leave confirmation release and the native web bundle at the same commit. The live top-level [release log](../../README.md#web-release-log) identifies later changes. The current guide alone is not the artifact: use the exact source, assets and dependency graph it references.

## Rebuild and prove it

Have Git, Node and npm in the versions above. Install dependencies through the lockfile. Save the checker and three inventories from the same docs revision, or keep a docs checkout alongside the pinned worktree as below. Rebuild in a fresh directory so local files cannot change the result.

```sh
git clone https://github.com/ignisrexleo/hesper.git hesper
cd hesper
DOCS="$PWD/docs/reproduction"
git worktree add --detach ../hesper-exact ecdc26a9066f55aaf233b71c8ae7e93948542580
cd ../hesper-exact
node --version  # v22.23.5
npm --version   # 10.9.9
node "$DOCS/verify.mjs" source .
npm ci --no-audit --no-fund
npm test
npm run build:pages
node "$DOCS/verify.mjs" pages walkthrough/dist
npm run build
node "$DOCS/verify.mjs" native dist
```

To verify against what was published, not merely the recorded manifest:

```sh
git worktree add --detach ../hesper-published 57d444de1625e7e141b80b99c25e998980acb2fe
node "$DOCS/verify.mjs" pages ../hesper-published
```

`gh-pages` is the exact static artifact if a rebuild is not needed. Its `.nojekyll` marker and Git worktree metadata are not app bundle files. Preserve the marker when deploying, serve the site over HTTPS at `/hesper/`, and do not replace `base: './'` with a root-relative base. On a hash mismatch, stop and inspect the first mismatching path, checkout, compiler version and lockfile. Do not “fix” the app to match a screenshot or accept a near match. Source verification checks the named tracked inputs; output verification also rejects unexpected files. The `.bat` digest is for its CRLF checkout form as specified in `.gitattributes`.

## Exact-source map

[Source inventory](source-files.tsv) names every tracked file in the pinned application source with its role, size and hash. [Pages hashes](pages-sha256.tsv) and [native web hashes](native-web-sha256.tsv) cover all generated files. Use these exact owners for state, assets and copy. The [behaviour contract](behaviour.md) tells a maintainer which state transitions and invariants must stay faithful. It deliberately does not create a second, competing copy of the lesson corpus or of the rendered strings.

## Updating the contract with a release

1. Add each shipped change to the root README release log. Update the current behaviour or the detailed maintenance notes where they change. Keep dated commit references, not links to an unverified draft.
2. Cut the source commit that builds the reviewed app. Use a clean checkout of that commit, the lockfile and the recorded toolchain. Run all tests and both builds; publish only the reviewed Pages bundle using the [release procedure](../../walkthrough/README.md#publish).
3. For a new exact snapshot, regenerate the inventory and asset digest tables using `python3 docs/reproduction/inventory.py /path/to/clean-built-source`, re-check them against the served bundle and its Pages tree, then update the pinned references in a docs-only commit so recording the source SHA does not create a circular dependency. Keep prior releases recoverable by their commit references.
4. Verify the current preview in a fresh signed-out browser. Do not claim a change is live just because its source or generated branch was pushed.

## Limits

Identical output means identical source inputs and byte-identical build artifacts. Interactive state also needs the same answers, access view, clock, browser preferences and, for shuffled questions, the same random inputs. Pixel comparison requires the same browser, OS, fonts, viewport, pixel scale, theme and motion preferences. This does not claim a bitwise-identical signed iOS or Android release. The native web bundle is verified here; Xcode/SDK versions, signing, entitlements, provisioning and physical devices are a separate release step. Never copy credentials, production secrets, exports or tester profiles into this repo. The reference generates a training prototype, not a medically approved release.
