# Foundation validation

## Final school content handoff — 2026-11-21

The archive checksum manifest passed. A separate byte comparison matched 25
integrated files to their originals, including the GeoJSON, its label sidecar,
all nine History visuals, all five effect WAVs and the three-locale voice
script. The GeoJSON and its Metro mirror share the same SHA-256. Catalog
regressions compare the original nine destination records and 53 presentation
media records to their approved baselines. GPS tests cover entrance-only and
polygon-only admission, uncertain samples, rearm and fresh startup validation.
Showcase regressions cover the D10 archival gallery and school capture rules.

`npm run check` passed TypeScript, zero-warning ESLint and **1,783 tests across
155 files**. The Android JavaScript export, SDK configuration, dependency check,
Expo Doctor (21/21), native patch guards, Viro touch suite and Android module
autolinking passed. Edge checks and local PostgreSQL journal, content and limiter
suites passed.

The D10 SQL migration is ready to apply to the configured backend. APK
packaging, Galaxy A53 audio and AR acceptance, and in-person verification of the
approximate D10 entrance are pending. See the
[final school handoff](content/final-handoff-2026-11-19/README.md) for recording
status and media scope.

## Featured AR, arrival and visitor flows — 2026-11-18

Feature regressions exercise the catalog-to-details navigation and both map
actions, reminder management, approved synthetic polygon and multipolygon
fixtures, the cross-screen arrival unlock, and localized Photo Islands reading.
The real Showcase session tests preserve a focused reader and camera host
through both view transitions, fence retired scan and photo callbacks, keep the
results list available during limited tracking, and exercise the guest path
without starting GPS or Places. Timestamp and alignment tests cover expiry,
overlapping bearings, and unstable camera heading.

`npm run check` passed TypeScript, zero-warning ESLint and **1,742 tests across
153 files**. Android bundle export, Expo dependency validation, Expo Doctor
(21/21), Android configuration, Android module autolinking, native patch
verification, and the Viro touch/renderer guard suite passed.

The nine-site on-site registry awaits approved boundaries and release content
references. History uses localized placeholders where supplied content has no
history chapter. Public audio stays silent pending approved EN/JA/KO voice and
effect files. The Android heading module is autolinked. Older compatible builds
without that module can present Nearby results as a list.

Physical acceptance requires an approved Android APK and an ARCore device.
Verify rear-camera directions outdoors at known bearings, stationary fixes,
native taps and animation timing, EN/JA/KO at larger text sizes, reduced motion,
and each audio preference combination after recordings are integrated. Verify
each site's admission with real inside, outside, excluded-area and re-entry
samples once its approved data is available.

## Expo Update configuration — 2026-11-13

Installed SDK 57 `expo-updates` and ran `eas update:configure` for the existing
project. The `development` and `preview` build profiles use matching update
channels; the CLI-selected runtime policy is `appVersion`. Native changes,
including dependency or native configuration changes, require a new build and
an app version change before publishing incompatible JavaScript; the policy does
not detect native changes automatically. Keep update exports on the matching EAS
environment so public configuration matches the intended build.

`npm run check` passed (1,485 tests / 130 files), as did `npm run check:android`
and `npm run export:android`. Resolved public configuration contains the existing
project ID, matching update URL and runtime policy. `npx expo install --check`
and `npx expo-doctor` reported six SDK patch-version mismatches (Expo, Constants,
Linking, Router, Sharing and Task Manager); they were not upgraded here because
the project has version-guarded patches. npm reported 15 dependency audit
findings during installation.

No APK was built and no update was published. Existing APKs cannot acquire the
new native update module over the air. A future authorized preview build and a
published, matching preview update are required to verify actual delivery on a
device. A preview release may need up to two cold launches; development builds
load updates through their Extensions UI.

## Expo SDK 57 patch alignment — 2026-11-13

Updated the six Expo packages flagged by the dependency check to compatible
SDK 57 patch releases. Expo Router 57.0.31 still contains the same three
upstream initial-link patch points; the guarded 57.0.31 patch applies and the
existing real-hook linking regressions pass. Other version-guarded patches remain
in place.

`npm run check` passed (1,485 tests / 130 files), as did `npm run
check:native-patches`, `npm run test:viro-touch`, `npm run check:edge`, `npm run
lint:edge`, `npx expo install --check`, `npx expo-doctor` (21/21), `npm run
check:android`, `npm run export:android`, `npm run test:limiter`, `npm run
test:journal-sync`, and `npm run test:destination-content`. `npm ci --dry-run
--ignore-scripts` passed; the actual clean install remains for CI. The export is
not an APK. No native build or device verification was performed.

## AR capture processing and review — 2026-11-12

Source commit `7122e58` adds the owner-selected ivory/forest photo review,
responsive contained canvas, stable Capture feedback, URI-fenced bitmap
loading/deadline, and readiness-gated Save/Share. Capture controller/service,
leases, native camera bounds and session/admission contracts are unchanged.
[Implementation and outstanding native checks](ar-capture-polish.md).

`npm run check` passed TypeScript, zero-warning lint and **1,485 tests across
130 files**. The focused photo/session suite passed **123 tests / 4 files**.
`EXPO_OFFLINE=1 EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android -- --max-workers
1` passed with 74 assets and 8.6 MB Hermes bundle
`index-04b74095aa25afd71cdd3283584a6134.hbc`. Diff checks passed before commit;
fresh read-only code review found no confirmed issues.

The owner reconnected the Galaxy A53 / Android 16 and explicitly authorized
low-battery testing. Using the existing development APK and current Metro source,
real processing feedback, bitmap-loading spinner, disabled-before-ready actions,
upright contained photo, ivory/forest layout and scrolling were observed. The
owner approved the visual result. A controlled Save showed success and its exact
MediaStore row was confirmed. Discard returned to the same live reader and
emptied the temporary cache while retaining the saved row. That test gallery
row was subsequently removed. Another capture + Android Back returned live
with an empty temporary cache and restored AR status-bar text. The Android
share chooser was observed/canceled without selecting a recipient; full tracking
recovery specifically after sharing remains unverified. Private screenshots and
a 20-second device recording are indexed in the report.

Short/narrow/landscape/large-text native layout, JA/KO, TalkBack and forced failure
trials remain separate coverage gaps. No settings were changed or GPS arrival
simulated as real. Battery was 12%→10%; camera was released after the checks.
No source behavior changed during verification and no APK was built.

## AR stability and reader refinement — 2026-11-12

Implemented on `feat/ar-experience-refinement`, through runtime commit
`1088e58`. [Implementation report](ar-reader-refinement-implementation.md)
records the traced first-navigation import/reveal stall, transition ownership
fixes, new toolbar/reader geometry, independent review and physical evidence.
The focus distance remains 2.25 units; destination content, native dependencies,
GPS admission and Passport authority did not change.

Final `npm run check` passed TypeScript, zero-warning ESLint and **1,475 tests
across 130 files**. `EXPO_OFFLINE=1 EXPO_PUBLIC_VIRO_SPIKE=1 npm run
export:android -- --max-workers 1` passed with 74 assets and Hermes bundle
`index-109acfaf1181f7755821e04437e2b547.hbc`. `git diff --check` passed before
runtime commits. This was an export, not a new APK build.

With the existing development APK and USB Metro on Galaxy A53 / Android 16:
a fresh first prototype navigation and five warm reopens passed; bounded native
startup Retry recovered a stationary tracking timeout. Final rounded controls,
clean text surface and larger landscape photo/credit rendered natively. ADB
Previous, A+/A−, Close and three rapid Close taps worked in observed trials;
Close restored the original cover without Recenter, and reopening retained the
photo page. Capture opened its real preview and Discard returned to the live
camera. Upright Recenter restored useful framing. A brief Home/app return
retained the focused photo at page 2/5. A longer background trial restored the
photo/page but remained in limited tracking; stable recovery is unverified. The
app was backgrounded to release the camera at 15% battery. Private final screenshots are indexed
in the report and excluded from Git.

This does not establish full physical acceptance. Remaining checks include
finger-tap reliability, controlled tracking loss/background during transitions,
Recenter during transitions, portrait media, large/JA/KO native rendering,
short viewport/large system text, bright/dim contrast and the real-arrival flow.
The current on-site GPS flow was not rerun and no simulation counts as arrival.
No new APK, deployment, merge or push occurred.

## ACLC real-arrival device verification — 2026-11-11

The owner reported being at ACLC. On the connected Galaxy A53 / Android 16,
using the installed development APK and current Metro bundle, the normal
Explore → Featured Destinations → ACLC map selection progressed from
“Checking stable arrival” to “Arrival verified for the selected destination”
and “AR experience unlocked”. The simulation action was not used.

“Launch draft AR” opened the selected-destination preflight. Starting native AR
reached the live rear-camera scene and four ACLC chapter covers; an ADB tap
opened Overview with its research text and reader controls. A brief Home/app
return restored the camera and the same focused Overview at page 1 of 2.
Temporary device captures were deleted after inspection.

This verifies a successful real-GPS admission and AR handoff at the reported
site, including one brief established-session recovery. ACLC content still uses
the draft/development provenance path and does not grant a Passport stamp.
Outside-radius rejection, boundary calibration, expired-session recovery,
walking routes and the other destinations were not field-tested in this check.
No source behavior or native configuration changed, and no APK was built.

## Featured research preview — 2026-11-11

The development selector has research stories and one or two locally bundled
photos for all nine featured destinations. Seven have a second source-identified
image; [research and provenance](featured-research-preview.md) records the
unverified claims and [the Android guide](featured-preview-android-testing.md)
gives the presentation sequence and limits. These are simulated development
sessions, not real-arrival admission or Passport authority.

On a Galaxy A53 running Android 16 with the existing development APK and USB
Metro, Lake Janagdan reached the native camera and rendered both overview images
through the page controls. The long credit wrapped onto a page by itself in that
check; the subsequent shorter credits have automated coverage but have not been
rechecked in the native reader. The other eight destinations, all translations,
outdoor GPS and route entrances were not checked in this device session.

After shortening the credits, `npm run check` passed typecheck, lint and 1,447
tests across 128 files; `EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android --
--max-workers 1` passed the Android Metro/Hermes export. This is not an APK build.
No new APK was built. On-site admission integration and the destination and
entrance checks remain outstanding.

## Owner UI refinements and sticky settings drafts — 2026-11-02

Owner feedback refines Saved, Featured/preview Nearby and Profile/Settings; the
later tab instruction replaces both dot and underline with semibold selected
text. [Full scope, review and evidence](design/seafoam-forest/OWNER-REFINEMENTS.md).

Saved View now starts one missing lookup as its explicit user action before
navigation. Details stays a disabled observer. Real cached names/addresses are
shown only with known matching language and original source age; missing/expired
content falls back to “Saved place”, with no automatic list fetch or persisted
provider metadata. Success/failure handoff, duplicate taps, cache expiry/clear,
wrong language, refocus, foreground return, remount and explicit retry are covered.
The provisional-name presentation, verbose radius help and numeric radius input
are removed. Slider/presets and precise restored values retain explicit Save.

Dirty settings expose sticky Save/Undo only while the regular Save action is
outside the measured scroll viewport. Undo restores both latest saved values,
resets an unfinished slider preview and respects in-flight save guards. Errors
are rendered on the sticky surface itself, with actual EN/JA/KO resources and
live language changes. Visibility checks cover scrolling both directions and
viewport/content layout changes; the page retains one scroll owner.

Final `npm run check`: strict typecheck, zero-warning ESLint, **1,342 tests across
118 files passed**. Final `npm run export:android` passed (8.5 MB Hermes bundle,
`index-e43810c11b0659b797567cc588bef2cf.hbc`), and `git diff --check` passed. Focused
behavior regressions were observed failing before correction. Independent review
found two issues, both reproduced/fixed: fresh Nearby masked by expired Details,
and sticky save errors appearing only offscreen. The final full check includes
both regressions.

Existing-APK captures confirm the initial language-padding/radius simplifications;
they predate the final sticky and tab changes. The original Metro server stopped
and was restarted. Latest native verification of sticky geometry/touch/error,
final selected text, direct Saved View and polished Nearby loaded/error states
remains pending; mocked tests and an export are not native acceptance. Private
captures and exact caveats are linked above. No device preference, account or
journal edits, APK build, new dependencies, native/Edge changes, push or merge.


## Seven-screen Seafoam reference corrections — 2026-11-02

Implemented on the existing `feat/seafoam-forest-ui` branch: `37e6ab7` completes
shared/bookmark/sync/Passport/preview/Profile/Explore details and removes ordinary
Place Details AR/coordinate rows; `8cab000` measures the complete compact Directions
summary/recovery/action block. AR source, native materials, service/persistence
interfaces and paid-request authority remain unchanged. See the pre-edit
[reference checklist and evidence ledger](design/seafoam-forest/REFERENCE-CORRECTIONS.md).

Final `npm run check` passed strict TypeScript, zero-warning ESLint and **1,332
tests across 118 files**. Final `npm run export:android` passed Metro/Hermes export
(`index-9fdca96e56b6a406da14c6d1d784d462.hbc`, 8.5 MB); no APK was built. Targeted
regressions failed before behavioral changes; the independent review's two
important findings (continuous progress geometry reset and installed-content
availability) were reproduced, fixed and included in the green full suite.
Warning foreground/surface contrast is 6.07:1; compiler tests verify emitted colors
and explicit non-AR heading weights despite HeroUI's same-named family aliases.

Existing Galaxy A53 / Android 16 development APK, local Metro, real signed-in
state: normal EN captures represent all seven families. Narrow 360×800 logical
units at 1.5 text covers EN/JA/KO Explore, Featured, destination preview, Saved,
and actual loaded provider Details/walking Directions. The existing saved May
Abohan record was explicitly opened/loaded; no names/addresses were fabricated.
Normal EN also covers an actual nearby response, a loaded route, draft mode and
expanded Journey. JA driving reached a real waiting/stale-location recovery
banner; it does **not** establish loaded driving. New Save/Saved/check, row action
icons, count=3 and real 0/9 progress are visible in the relevant captures.

The native matrix remains partial: normal JA/KO, narrow Profile identity/language/
radius, failed sync/guest, denied/provider failures, loaded driving, TalkBack,
IME and outdoor GPS/navigation are unverified. Capture automation stopped
obtaining fresh UIAutomator snapshots after the final display reset; stale XML,
mislabeled files and loading states are excluded from loaded acceptance. Those
code paths retain real-screen/hook/service regressions, which are separate from
native acceptance. Private evidence and exact filename caveats are in the ledger;
no account/location screenshots are committed. There is no complete comparable
baseline capture set.

Restored English (visually confirmed), font scale **1.1**, physical **1080×2400**
with no size override, and preexisting density override **420**. Radius remains
**500 m**; the three original bookmarks, zero stamps and account were not edited.
Only explicit app actions submitted provider searches/details/routes. No AR entry,
sync retry, permission revocation, reminder activation, external navigation,
new build, push, PR, merge or deployment was performed.


## Final ordinary-timing Android confirmation (#39) — 2026-11-02

After the owner reconnected ADB, the existing Galaxy A53 / Android 16 development
client loaded **`81e31c5377120345e77dcb4c8779bf59357fb648`** from this checkout's
Metro with `EXPO_PUBLIC_VIRO_SPIKE=1` and USB reverse forwarding. The runtime
fix remains `b60b1d0`. The installed Gorhom handle source matched the original
SHA-256 recorded below; no timing alteration or application diagnostics remained.
No APK was built or installed. English, font scale 1.1 and location enabled were
retained, with no account/journal/preference changes.

The original sequence passed at ordinary native timing: All → nonexistent query
→ dismiss keyboard → Search retained the visible title, handle and empty message.
Profile → Explore retained the empty sheet; its settled capture had no location-
loading guidance. Expanded/collapsed empty states and a repeated explicit no-match
search stayed visible. A subsequent named query and Search this area also kept
the shell (both returned no matches within that search scope). Clearing the query
and explicitly searching nearby returned **20 places**, visible in both detents.
Selecting a real marker exposed the selected-place actions; another no-match
search then replaced it with a visible empty sheet. Every settled capture retained
the title and expansion control without a location-loading message.

This completes the previously pending normal-timing device confirmation. It adds
to the controlled failing/passing late-measurement reproduction below; it does
not claim that the historical intermittent sequence spontaneously failed again.
Slow/error and exact request-count assertions remain automated evidence. Broader
AR/on-site checks and the separate locale-switch Details observation remain as
recorded below. Private captures, UI trees and SHA-256 manifest are in
`.superpowers/reviews/2026-11-02-explore-39/final-normal-manifest.json`; none are
published. Metro was stopped after the check, as requested. A fresh
`npm run check` passed strict TypeScript, zero-warning lint and **1,307 tests /
118 files**; `git diff --check` passed.

## Explore native opening race (#39) — 2026-11-02

Fix: **`b60b1d0`**. The owner's additional observation was that failed returns
lacked the transient location-loading message. Clean attempts still worked, so
those attempts were not treated as evidence that the original report was false.
The investigation isolated a native layout-ordering failure that produces the
same completely blank dock.

**Confirmed mechanism:** Explore set `animateOnMount={false}` on pinned Gorhom
5.2.14. This initializes the SDK's mount-complete flag before its handle has been
measured. If the index-prop effect runs before handle readiness, its snap request
is discarded. When measurement arrives later with unchanged detents, the native
reaction skips reevaluation because opening is already marked complete. The
native position can remain at the initial window height and its derived index
at `-1`; Android's actual BottomSheetBody hides the entire body at that index,
including the handle. The white lower region is the uncovered scene, not an empty
provider response replacing the sheet.

**Controlled physical reproduction:** on the same Galaxy A53 / Android 16 APK,
both existing native handle measurements (layout and Fabric bounding rectangle)
were temporarily delayed by 400 ms, retaining their real measured height of
24 dp. With GPS ready and scene geometry stable, the unchanged product behavior
left selected-place and subsequent no-match sheets entirely invisible. Diagnostics
showed search state reaching `empty` while native index remained `-1`, position
914.29 dp. UIAutomator exposed neither the title nor expansion action. This was
a deliberate late-measurement test, not a claim that the intermittent original
sequence spontaneously failed during a clean run.

The product fix enables the SDK's layout-aware mount opening, as the existing
Directions/AR docks already do. With the **same 400 ms delay**, selected and
no-match sheets opened with their title, handle and empty guidance visible;
the native callback reached index `0` / position 663.83 dp. A location-loading
message, new GPS sample, map remount or automatic provider retry is not required.
The initial sheet now uses the library's normal mount animation.

All temporary application diagnostics and the dependency timing alteration were
removed. The SDK source was restored byte-for-byte (SHA-256
`73e84c5fc33ac0dbb3893c3b55a9165d06f8f5257bfb50cf2e14a7a3e2ce3532`) before
final checks/export. There is **no dependency patch, APK build, permission,
location-lifecycle, provider-contract or persistence change** in the fix.
Private before/after captures and geometry-only traces remain in
`.superpowers/reviews/2026-11-02-explore-39/`; incidental captures outside ARgala
were discarded. No diagnostic coordinates, queries, credentials or raw provider
errors were logged by the probes.

**Regressions:** the previous native boundary incorrectly opened every sheet as
soon as readiness changed, masking a dropped initial request. Its visibility
projection now distinguishes pending native opening from already-completed
opening, retaining the real SDK prop validator/reactive-value hook. Four new
cases exercise the actual HomePlaceSheet and EN/JA/KO MapScreen with a selected
place → no-match remount, late native readiness, unchanged geometry, continuously
ready GPS and production query defaults. They verify visible title/handle/status,
retained map identity and exact request counts through focus/foreground changes.
The driver projects opacity-hidden native children as absent; it does not establish
full native lifecycle or animation equivalence.

All four new cases were observed failing before the product fix (**4 failed /
76 passed**). The focused four-suite run then passed **172 tests**. Final
`npm run check` passed strict TypeScript, zero-warning lint and **1,307 tests /
118 files**. `EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android -- --max-workers 1`
passed (8.5 MB Hermes bundle). `npm run check:native-patches` passed with zero
updates; `git diff --check` passed. Independent source review found no blockers.
The phone initially disconnected before the ordinary-timing pass. The owner
subsequently reconnected it and that check passed, as recorded above. The
controlled before/after and normal-timing device confirmation are both completed.
Metro was stopped after verification, following the owner’s earlier request.

## Connected Android issue QA and feasibility-page retirement — 2026-11-02

The owner reconnected the phone after the initial offline pass below. Device
captures cover approximately 14:15–14:47 Asia/Manila, first with `92d02b7`
(runtime changes through `e95f5bb`), then **`2204375`** after the owner explicitly
requested removal of the unused Viro feasibility page.

**Device/build:** Samsung Galaxy A53 / SM-A536E, Android 16 / API 36,
1080×2400, physical density 450 / existing override 420. Existing development
APK 1.0.0, version code 1, updated 2026-10-30 09:20:50; SHA-256
`ad5cc55cf6259bb4f93abd8ef9c0a702770aaa7a3045d850b8bc9d7de0403d0e`.
Installed Google Play Services for AR reports `1.44.241490493`. USB reverse for
8081 was restored and the implementation checkout's Metro served the phone.
No APK was built or installed. Battery rose from 44% / 37.6°C to 48% / 37.1°C
while USB charging.

Private original screenshots, UIAutomator trees, camera-service snapshots and
hash manifest remain in the ignored local directory
`.superpowers/reviews/2026-11-02-issue-qa/`. They include personal camera, map and
account content and must not be committed or published. UI trees can lag a
transition; the settled captures and owner observations carry the results.

| Area | Physical evidence and boundary |
| --- | --- |
| #39 Explore | At normal text (original 1.1), All + nonexistent query after keyboard dismissal retained the title, native handle and localized empty message. Profile return, a repeat, subsequent named query and Search this area also retained the shell. Explicit empty-query nearby search returned 20 places. The audit's blank dock was **not reproduced**; leave #39 open, with no speculative sheet fix. Slow/error rendering is automated evidence only. |
| #40 Directions | Actual walking and walking→driving replacement previews showed the exact neutral waiting text and accurate displayed/selected mode in EN and JA at 1.1, and KO at 1.5. Location services were temporarily disabled to hold the waiting state. Expanded sheets exposed the full guidance; collapsed primary controls remained available. No new route result is claimed. Settings changes/navigation required a fresh explicit handoff; continuously focused live-locale behavior remains covered by component tests. |
| #42 Explore | Selecting a real result opened its callout and selected-place sheet, with Google's marker toolbar absent in both detents. Google logo remained visible. ADB taps exercised Recenter in both detents and the sheet's Directions handoff. Open in Google Maps launched the actual Maps activity; returning retained selection. KO at 1.5 also retained selected-place/expanded controls and attribution. UIAutomator exposed translated labels; TalkBack traversal was not run. |
| #41 original square, before retirement | The lazy page loaded from Metro, displayed preflight and reached live camera / Tracking ready. The owner confirmed finger-pad hold/release increments the interaction count. Background return showed explicit Retry. The owner then requested that this unused page be removed. |
| #41 retained ring | The lazy page loaded, explicit Start opened the native camera and rendered Overview. The owner confirmed held open, reading controls and Close work; the tile displayed Opened. After a settled three-second Home interval, camera-service active clients were empty. Return restored the live ring and Opened state within its existing grace. This is a brief lifecycle check, not a complete spatial-stability or expiry test. |
| Ring permission recovery | With camera grant temporarily revoked, explicit Start displayed localized camera guidance, Open device settings and Retry. Restoring the original grant and explicitly pressing Retry returned to the live ring. No system permission/install/update/decline prompt was forced. |
| Removed feasibility page | Profile on the updated JavaScript showed the ring entry and no Viro feasibility action. Opening `argala://viro-spike` produced Expo Router's Unmatched Route page; the old AR page no longer opens. |

**Additional unresolved observation:** after changing EN→JA through Settings,
the retained Google selection had no usable details. Two explicit More Information
presses did not restore the place during this run; no cause or provider-call
count was established. A fresh explicit area search and marker selection supplied
usable same-language data and allowed the JA Directions checks. This is separate
from #39's entirely blank sheet: title/handle/recovery UI remained visible. Keep
this recovery case for follow-up rather than treating it as a verified fix.

**Restoration:** English app copy, original system font scale 1.1, system locale
en-GB, activation radius 500 m, location enabled and camera granted. No bookmark,
stamp, account, onboarding or radius edits were made by the automation. Font-scale
changes recreated the Android activity; GPS was reacquired through explicit Retry
when needed. The final app was backgrounded and camera-service active clients
were empty. Metro was subsequently stopped at the owner’s request before
preparing the pull request.

**Removal verification:** two new/updated Profile/navigation assertions failed
before implementation (retired action/route still present), then the focused
Profile/navigation/native-startup/session run passed **81 tests / 4 files**.
Final `npm run check` passed TypeScript, zero-warning lint and **1,303 tests /
118 files**. The count decreases because obsolete entry tests were removed and a
real Profile locale/remaining-entry regression was added. Final
`EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android -- --max-workers 1` passed
(8.5 MB Hermes bundle); `git diff --check` passed. A separate read-only review
found no source blockers. Shared SceneBoundary/startup code remains because the
retained session imports it; no dependency/native/provider changes.

**Still pending:** on-site selected-destination GPS/admission, unsupported hardware,
AR-services install/update/decline, a full ring chapter/page/font/locale sweep,
controlled tracking-loss/world-frame stability, full text-size×locale×viewport
matrix and TalkBack. No connected-Metro bundle-error overlay occurred, so the
previous blank-after-error-dismiss scenario was not reproduced or patched.

## Initial offline issue checks — 2026-11-02

Baseline: `058f8bc` (`main`), branch `fix/explore-directions-android-qa`.
Implementation revision: `e95f5bb` (with `6eb49a9` investigation coverage and
`0934509` Directions guidance). Existing untracked owner reference
material, preferences and account data are preserved. Paid place photos (#19)
remain deferred; no dependency, native configuration, backend or schema changes.

**#39 — investigation remains open.** The baseline relevant suites passed
**152 tests / 3 files**. New real Explore screen probes pass against the unchanged
sheet implementation in EN/JA/KO: deliberately nonexistent All query, delayed
loading, empty response, tab refocus, foreground return, query invalidation,
subsequent named search, Search this area, sanitized failure, explicit Retry,
success and remount. They assert actual sheet title/status text and handle
composition, positive snap points, retained map/sheet identity while mounted,
collapsed/expanded states and normal → 1.5 font-scale configuration. They use
`src/lib/query.ts` production defaults; four explicit submissions produce exactly
four search calls, with no automatic nearby/details/routes calls or remount retry.

No blank sheet was reproduced in these component probes. Native sheet layout,
scroll offset, IME dismissal and touch delivery are mocked; they cannot identify
whether the audit failure came from native layout/readiness, scroll state or
another cause. No speculative sheet change or map remount recovery was applied.
The reported sequence must still be repeated on the phone against this revision;
#39 must remain open until native evidence establishes the cause or recovery.

**#40 — mode-neutral waiting guidance.** `directions.waiting` now says
“Waiting for your current location to plan the route…” with equivalent JA/KO
resources. Three new real Directions screen regressions failed on the old copy
before passing with the resource changes. They cover walking, driving and
walking → driving replacement previews, live EN → JA → KO changes, selected
and displayed mode labels, and the appropriate single request when fresh
foreground location becomes available. No route-mode behavior changed.

**#42 — intentional native toolbar suppression.** Explore passes
`toolbarEnabled={false}` to MapView. The new regression failed with the prior
undefined prop, then passed with suppression. Marker selection, Recenter in
both detents, Directions handoff, expanded Open in Google Maps and actual
provider-attribution links remain available without extra provider work.
The test retains real attribution/linking code and mocks native boundaries.
Google's native logo/legal placement and actual tap/TalkBack delivery still need
Android verification.

**#41 — development server evidence.** Following the [development-build workflow](https://docs.expo.dev/develop/development-builds/use-development-builds/),
Metro was started from this implementation checkout with
`EXPO_PUBLIC_VIRO_SPIKE=1 npx expo start --dev-client --localhost --port 8081`.
The SDK 57 manifest and main Android development bundle returned HTTP 200.
Both lazy screens (`destination-ar-screen`, `destination-ar-session-screen`)
and both native scene modules (`destination-scene`, `destination-ring-scene`)
returned HTTP 200 with JavaScript module payloads.
These are host HTTP/compiler checks; they do not establish bundle evaluation in
the installed APK or successful native AR. Private manifest/bundle captures stay
outside Git because they include public runtime configuration.

**Checks:** focused final run **159 passed / 3 files**;
`npm run check` passed strict TypeScript, zero-warning lint and **1,305 tests /
118 files**. `EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android -- --max-workers 1`
passed (8.5 MB Android Hermes bundle). `git diff --check` passed. The existing
NO_COLOR/FORCE_COLOR environment warning appeared during bundling; no export
failure. Follow-up `npm run typecheck` and `npm run lint` also passed after
strengthening the sheet text/lifecycle assertions. The first manifest probe preceded Metro readiness and was refused;
the subsequent manifest/main/lazy requests succeeded. Export/HTTP success is
separate from an APK build and from device testing. No Edge/SQL checks were
rerun for unchanged areas.

**Review:** a separate read-only reviewer found no confirmed blocking source
issues. Native rendering, focus delivery, keyboard behavior and hardware remain
outside that source review. The Explore tests retain the suite's existing short
async-flush convention; slow-CI timing sensitivity remains a minor test risk.

**Device evidence and pending acceptance:** repeated `adb devices -l` checks
through 14:08 Asia/Manila listed no connected or unauthorized device. The owner
intends to reconnect; the audit's Galaxy A53 / Android 16 is historical context,
not a device/APK identified during this run. Current APK version, native module
capabilities, USB reverse forwarding and on-device JavaScript evaluation remain
unverified. No APK was built or installed, no phone settings/session were changed,
and no sensitive device screenshots were captured. Metro is left running on
localhost:8081 with Viro opt-in and the warmed implementation revision above.
Once ADB detects the phone, restore `adb reverse tcp:8081 tcp:8081` and connect the
existing development client before attempting the physical checks.

| Acceptance area | This run |
| --- | --- |
| #39 original no-match/keyboard dismissal → Profile return → named search → area search | Component probes pass; Android reproduction, native scroll/snap/layout tracing pending |
| #40 walking/driving/replacement waiting and live EN/JA/KO labels | Real-screen component tests pass; phone presentation pending |
| #42 selected marker, Recenter, replacement actions and attribution at both detents | Native prop/actions covered by tests; actual placement, taps and TalkBack pending |
| Normal/large system text, short screens and EN/JA/KO on Android | Font-scale configuration/component composition only; native rendering pending |
| #41 both prototype preflight, permission guidance, startup, camera, tracking, held interaction, background interruption and explicit recovery | Host lazy bundles compile/serve; installed-client/native scenarios pending |
| Definite unsupported hardware, denied permission and AR-services install/update/decline | Not exercised; no hardware/support conclusion |
| Connected-Metro blank-after-error-dismiss | Not reproduced on a device; no speculative product fix |
| On-site GPS/admission and simulation | Neither run; host bundling grants no on-site or simulated acceptance |

## Design coherence refinement — 2026-10-31

From main `775f9da`, the scoped cleanup preserves the approved October 30 compact
Explore header, measured Directions peek, farther AR panels and held collapse
interaction. [Audit, skill provenance and before/after evidence](audits/2026-10-30-design-coherence.md)
record the design authority and full screen coverage/limits.
Incremental commits are published in [PR #36](https://github.com/mjfelecio/ARgala/pull/36),
which tracks repository CI and review decisions separately from device acceptance.

Installed official Impeccable 4.8.0 for project Codex (reviewed source/installer,
no force or app dependencies), portable `argala-ui`, and evidence-backed PRODUCT /
DESIGN indexes. Existing Expo design-system/native-UI/animation guidance was
evaluated; overlapping Taste was not installed. Codex hook approval remains an
interactive `/hooks` step; this session does not claim it ran in Codex.

Changes keep growing Profile/guest content within SettingsForm's existing scroll
owner; simplify Featured destinations to name-first white tappable surfaces with
maintenance below the catalog; and virtualize Saved with subordinate removal and
bounded visible IDs. IDs, navigation, full accessible identifier, save/draft logic,
catalog status, provider/sensor/admission/storage/localization contracts remain.
No new copy, native configuration, dependency, backend or production review route.

**Automated/static:** deliberate failing-before/passing-after real-screen
regressions; focused layout/catalog/Saved run **41 passed**. Final `npm run check`
passes strict TypeScript, zero-warning lint and **1,266 tests /116 files**.
`npm run check:native-patches` passes with zero updates; `git diff --check` passes.
`npm run export:android -- --max-workers 1` passed on the explicit rerun: 3,000
modules and an 8.5 MB Android Hermes bundle. The cancelled attempt is not counted;
an export is not an APK/native build. Edge/SQL/native-configuration checks were not
rerun locally for unchanged areas; PR CI repeats the complete matrix.

**Independent review:** a separate owner-authorized read-only agent reviewed
`775f9da..3d04976`, relevant consumers/resources and browser comparisons, finding
no confirmed source blockers. Its independent typecheck, zero-warning lint,
five focused suites (**84 tests**) and baseline-to-HEAD whitespace check passed;
no tracked files changed. This is source/render review, not Android acceptance.
The bounded FlatList test double does not verify native recycling or scroll
window eviction/re-entry.

**Rendered only:** actual production components + HeroUI/CSS/fonts/resources in
an isolated React Native Web harness, synthetic journal and mocked service context.
18 baseline /27 after screen-state probes and six Profile input-scroll captures
per revision. EN/JA/KO at 360×800 normal and 320×640 with 1.5 text-only enlargement;
Saved empty/loading/read-error states. Reviewed captures and browser bounds show
no horizontal overflow or sub-48×48 button targets; no uncaught after-probe JS
exception. Browser review exposed and corrected HeroUI CSS/class-merger precedence.
Browser font scaling/insets, color diagnostics and keyboard differ from Android.

**Not performed:** no connected ADB device, fresh APK build/install, native Yoga /
TalkBack /keyboard /touch /fling or foreground acceptance, AR tracking/camera/photo
checks, live authenticated/provider checks, on-site GPS or background reminder
delivery. No account reset, synthetic runtime location, new content approval or
device data modification. Existing compatible APK can load these JS changes via
Metro; any new APK still requires specific owner approval.

## App shell navigation — 2026-10-19

Branch `feat/app-shell-navigation` starts from current main `b15a37d`, which includes the merged Home Map and UI infrastructure. The shell implementation is `8dc6226`. The [navigation guide](app-shell-navigation.md) records route structure, component reuse, layout ownership, visual deviations and the Android acceptance checklist.

Agent-run checks after the implementation:

- `npm run check`: typecheck, lint (zero warnings), **30 test files / 221 tests passed**; baseline was 29 files / 209 tests.
- Focused shell/map/AR/SDK-hook run: 4 files / 71 tests passed before the final handoff reducer case; the complete check above includes that additional case.
- `npx expo install --check`: dependencies up to date; no dependencies or native configuration changed.
- `npx expo-doctor`: **21/21 checks passed**.
- `npm run check:android`: passed SDK 57, Android-only configuration, foreground/camera permissions, blocked audio/background permissions, Maps injection and APK profiles.
- `npm run export:android`: completed the Android Hermes export. The terminal emitted environment color-flag warnings; this is not a runtime failure. An export does not prove an APK build or device presentation.
- `git diff --check`: passed.

An independent read-only review found no confirmed code issues and reran the shell, map and SDK-hook suites: **47 tests passed across 3 files**. Installed Maps 1.27.2 Android source retains the `GoogleMap` while detaching a tab, saves/restores features and padding, and pauses/resumes the native view; it does not destroy the map on tab detach. Physical reattachment and credits still require the acceptance checks below.

[GitHub validation run 39251306529](https://github.com/mjfelecio/ARgala/actions/runs/39251306529) passed the complete PR workflow, including Edge typecheck/lint and the isolated PostgreSQL limiter test, in addition to the app and Android checks. These Edge/limiter checks were run by CI, not repeated locally for this navigation-only change.

Development APK build: [EAS bdcbe9f3-7101-4833-aab8-dbe867ba4529](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/bdcbe9f3-7101-4833-aab8-dbe867ba4529), using the existing `development` profile/environment and existing Android signing credentials, from implementation commit `8dc6226`. The EAS record supplies build status and the install artifact; it does not establish installation or presentation verification. Use Metro from this branch for the current JavaScript.

Regressions first reproduced duplicate map branding/actions, loss of the native map during a GPS restart, and a redundant map bottom inset. Coverage now exercises configured tab destinations and active icons/colors, native bottom-inset allocation, Settings/return actions, live English/Korean/Japanese labels, installed SDK tab/stack reducers for Back/direct AR entry/POI parameters, persistent selection/route/expanded sheet during GPS restarts, and credit/sheet geometry in the reduced scene. Existing actual-screen tests cover explicit Places/details/Routes requests, failure recovery, focus/foreground/remount cost guards, AR-to-map handoff, attribution and walking warnings. New sensor cases exercise the installed SDK focus hook with delayed navigation readiness, real AR screen/location hook, camera unmount, GPS/compass cleanup on blur, restart on return, and late native subscription disposal.

Native rendering, hardware and network boundaries are replaced in the Node component tests. The local environment has no installed Android emulator/ADB or connected USB phone. EAS CLI authentication works, but `simulator:availability --json` returned `available: false` for the configured team. No cloud simulator session was started. Consequently the new shell has **not** been visually verified on an Android development build or physical device, and this work makes no new claim about live GPS, compass, camera, Maps, Supabase or paid Google integration. The guide's acceptance checklist remains required, including both Android navigation modes, larger text, permission revocation, direct links/Back, AR handoff, route framing and attribution above the expanded sheet.

## Foundation baseline — 2026-10-17

Local validation on 2026-10-17 used Node 22.19.0, Expo SDK 57.0.30, TypeScript 6.0.3, Vitest 5.0.5, Deno 2.9.6 and PostgreSQL 14. The existing ARgala root contains the project; no nested app or separate worktree was created.

| Check | Evidence/result |
| --- | --- |
| Lockfile installation | Clean `npm ci` completed after an interrupted registry download was diagnosed and recovered. |
| `npm run check` | Passed after sensor-startup follow-ups: strict TypeScript, zero-warning ESLint, 127 tests across 22 files. |
| `npm run check:edge` | All three Edge entrypoints type-check under Deno. |
| Deno lint | Shared implementation and Edge handlers pass. |
| `npm run test:limiter` | Actual isolated PostgreSQL migration: 32 concurrent calls allowed 30/denied 2; privileges and window reset passed. No existing database was used. |
| `npx expo install --check` | SDK-compatible dependencies confirmed. |
| `npx expo-doctor` | 21/21 checks passed. |
| `npx expo prebuild --platform android --no-install` | Android native project generated successfully; required permissions and blocked audio/background location inspected. Generated native files stay ignored. |
| `npm run check:android` | Introspection validates SDK/platform/package, foreground/camera permissions, blocked audio/background permissions, native Maps key injection, and EAS APK profiles. Uses a nonfunctional process-local validation marker, not a real key. |
| Android export | Source including the sensor-startup/focus follow-up passed Metro/Hermes export (4.5 MB bundle). This is not an APK/native compilation. |
| Independent review | Review follow-ups cover Android camera compatibility/recovery, watcher health, route framing, manual paid requests and localized location/Edge/auth errors. Regression evidence appears below. |
| Dependency audit | `npm audit --omit=dev` reports 30 transitive counted findings (19 high, 11 moderate, 0 critical), rooted in four advisories. See details below. |

The initial main scaffold was checked against the SDK 57 Router template manifests before its first commit. Full compiler/lint/test validation followed the recovered dependency installation on the implementation branch. The branch preserves each coherent unit and its validation in Git; no history was squashed.

## Test coverage and limits

Tests cover coordinate boundaries, finite inputs, Haversine/antipodal/dateline distances, geographic bearing, heading normalization/relative angles, inclusive radius checks, late native subscription cleanup, auth credential normalization, public environment validation, arbitrary Places centers and radius bounds, provider normalization/attribution, field masks, the 20-result cap, authentication/rate limiting/body-size/error behavior, WALK routes/duration/warnings, malformed polylines, preferences localization fallback, and current/legacy Supabase runtime key selection.

Camera regression tests render the real screen with native boundaries mocked to reproduce SDK 57 Android's missing web-only availability API, initial permission lookup failure, and focus/background state. They prove the screen's control flow and recovery behavior, not hardware rendering. Pure utilities and handlers use Vitest; the limiter test runs actual PostgreSQL in a disposable cluster.

PR #1 follow-ups add four real-hook regressions for watcher callback/setup failures preceding a successful one-shot fix, recovery only when continuous updates resume, and competing watcher/one-shot failures. The reported asynchronous race failed before the fix and passed afterward. Watcher health is now independent of retained coordinates, and a one-shot request cannot erase a watcher failure.

Four map component regressions exercise the actual screen, query client and polyline decoding with native/network boundaries mocked. They cover successful route fitting with padding, a stable viewport during later GPS updates, failed requests, deferred focus and nonzero Android layout. The missing viewport update failed before the fix. These tests verify the map command and lifecycle guards; native camera framing still requires a device.

Four additional map regressions use the production query defaults (`staleTime: 0`, `gcTime: 0`) and reproduce unintended paid requests before the fix. Nearby, details and route observers now stay disabled; Search, POI selection and Walk explicitly fetch the corresponding query. Tests cover focus/foreground changes, location-driven remounts, repeated Search at unchanged or moved coordinates, and explicit recovery after failure. Returning to the map never initiates a provider call; the first nearby search also requires Search. Query data remains transient and is discarded when unused.

Three timeout regressions run the real location service, hook, status component and i18next resources, mocking only native boundaries. Fake timers reproduce the actual 15-second GPS timeout in English, Korean and Japanese and verify successful retry clears the error and cancels the timer. Korean/Japanese cases failed with the previous hardcoded English message. The service now throws a typed timeout error; the hook preserves its code and the UI selects the localized resource. A later one-shot timeout still cannot replace an existing watcher failure.

Edge failure regressions verify structured codes survive the client adapter, malformed/transport/invalid-response failures have typed fallbacks, and successful data remains validated. Six map component cases use real translation resources to cover nearby, details and route failures in Korean/Japanese, including rate limits, upstream errors, unavailable walking routes, unknown codes and ordinary errors. Failures reproduced before the fix. Map errors now select localized resources by code rather than rendering provider messages; unknown failures use a localized generic fallback.

Thirteen auth regressions exercise actual screens/provider and translation resources with the Supabase client boundary mocked. They cover known sign-in/registration codes, the SDK's specialized weak-password and network error classes, unknown-code fallbacks, live language changes, sign-out failures and returned/thrown session-restoration errors. Raw SDK messages reproduced the failures before the fix. Auth state now retains translation keys, and UI boundaries translate them with English/Korean/Japanese resources. These tests do not establish live authentication or email delivery.

Fourteen additional location-status cases reproduce non-timeout failures through the real Expo adapter, hook, UI and locale resources. They cover permission/services/one-shot rejection, invalid one-shot coordinates, watcher setup rejection, native watcher callbacks and invalid watcher coordinates in Korean/Japanese. Known invalid-position and unavailable-update codes select localized resources; unknown failures use `location.unavailable`. Diagnostic error text never reaches the UI. Late one-shot success retains watcher failures and their codes. The timeout tests remain in the expanded `location-status.test.ts` suite.

The related message-state audit found Settings still retained translated text. Two screen regressions reproduce a visible validation message staying in the old language even when the new locale resource exists. Settings now keeps typed message keys for validation, save success and save failure; rendering translates them using the current language. These checks use real Korean/Japanese resources.

Five Places integration cases exercise the real client, Edge adapter, authenticated endpoint wrapper and Google request builder with transport/auth/provider boundaries mocked. IDs of 513, 1000 and 4063 characters reach the provider URL unchanged; the last request fills the complete 4096-byte budget. A 4097-byte envelope fails before quota consumption/provider work, and an identifier that alone exceeds the budget fails before invoking Edge. The original 512-character validation reproduced the failure before the fix. The application body limit, format validation, authentication and limiter order remain intact. This proves contract handling, not the existence of the synthetic IDs or live Google responses.

## Project-owner setup report — 2026-10-18

The project owner reported that every step in the [Android setup walkthrough](android-setup.md) worked correctly, including the sequence from external-service configuration through running the app on a phone. This is user-reported evidence, separate from the agent-run automated checks above. The report did not include a device model, Android version, EAS build ID or individual scenario results; those details have not been inferred, and the setup-guide PR does not repeat deployments or builds.

The historical configuration limitations below describe the original foundation validation on 2026-10-17, rather than the current state of the owner's configured environment. Broader permission, lifecycle and field checks remain necessary before client UAT. Use the guide's device checklist to record future evidence.

## Android sensor-startup follow-up — 2026-10-18

The owner subsequently tested on a Samsung A53 5G running Android 16. Sign-in worked, but location remained on “Finding your location…” until the app closed, and the camera appeared only after reopening. The development server showed no error, including when the app closed. This qualifies the earlier general setup report: successful installation/sign-in did not establish functioning GPS or camera startup. A native crash stack and build ID were not supplied, so the cause of the process exit remains unverified.

Five regressions failed before the fix: a foreground change between render and listener registration was missed by the shared app-state hook, the same race prevented the real location hook and camera screen from starting, and stalled permission/services checks never reached the existing GPS-only timeout. The foreground hook now uses a subscription-consistent native snapshot. One 15-second deadline bounds the complete focused location attempt and retires its owner on expiry, ignoring late results and removing late subscriptions. Existing watcher-health rules remain covered.

Twelve added cases cover those failures, subsequent foreground changes/listener cleanup, immediate camera permission grant, late watcher/fix completion after timeout, watcher success while the one-shot request stalls, and leaving/returning through a permission activity. Independent review exposed stale/pending heading state after the timeout stopped its watcher; two further failing cases drove clearing the heading and marking it unavailable when the owner expires. The complete suite passes 110 tests across 20 files, with lint and typecheck. Native boundaries are mocked; these results do not establish that the Samsung hardware behavior or process exit is resolved. Revalidation on that phone remains required. No dependency, native configuration or native-module changes are needed for these JavaScript fixes.

The owner retested that first fix and reported unchanged behavior, including after clearing the bundle cache and app data. The only supplied log was Supabase's deprecated `lock` option warning; no native crash stack was available. This retest means the initial fix has not resolved the reported phone behavior.

A follow-up reproduction uses the installed Expo Router 57 hooks with fixture navigation contexts and a pending navigation-container ref. In that condition the route can report focused while `useFocusEffect` never invokes its callback, so the location deadline is never created. Earlier tests replaced that hook with a plain effect and missed this gate. Location startup and camera permission refresh now use effects owned by the reactive focused/foreground state. Camera permission lookup is explicitly owned by that lifecycle, with rejected lookups handled. Four new regressions failed before these changes and pass afterward: first GPS startup, its deadline, cleanup on loss of focus and camera permission refresh after foreground return. The reproduction establishes an SDK lifecycle condition; it does not establish that this is the condition occurring on the Samsung phone.

Development builds now show a selectable JSON indicator with `sensorDebug: 2`, foreground/focus state and location startup phase (`waiting`, `permission`, `services` or `position`). A matching console trace records state transitions. Camera diagnostics show permission and lifecycle state. These contain no coordinates, credentials or raw native errors and are excluded from release display/logging. One additional real-hook/status regression checks the diagnostic path. Full typecheck, zero-warning lint and 115 tests across 21 files pass. The next phone test should confirm the marker and supply its state if startup still stalls; native process-exit diagnosis remains outstanding.

The owner's next phone trace confirmed the v2 bundle and repeatedly alternated `active: false` / `active: true` with `focused: true` and `phase: permission`. Inspection of the installed Expo 57 Android code found that the request API delegates to `Activity.requestPermissions` even for existing grants. The hook requested again on each foreground return, disposing the previous owner and its deadline. A regression using the real adapter, foreground hook and status UI reproduced four queued native requests while the first permission activity was pending. This supplies evidence for a permission/lifecycle feedback loop; there is still no native crash stack establishing the cause of the process exit.

The adapter now reads current permission before prompting, skips existing grants and permanent denials, and shares only in-flight work across replacement owners/consumers. A mounted attempt can initiate one prompt; a denied state requires an explicit Retry to prompt again. Foreground return still rereads permission so revocations take effect, and settled grants are not cached. Independent review found that a Retry joining a stalled check-only read could lose its prompt intent; a failing regression drove preserving that intent while retaining one native operation. Ten lifecycle cases cover existing grants, repeated activity returns, denial/Retry, permanent denial, revocation, concurrent consumers, stalled requests, rejected reads and the reviewed Retry edge case. Two more real-resource cases cover permission-read errors in Korean/Japanese. Typecheck, lint and 127 tests across 22 files pass, along with Android Metro/Hermes export. The development marker is now `sensorDebug: 3` / `[ARgala sensor startup v3]`. Hardware recovery and process-exit behavior still need a phone retest; these changes require no native rebuild.

After commit `1d23b22`, the owner confirmed that the app is working on the previously identified Samsung A53 5G / Android 16. This is owner-reported recovery of the reported startup problem. Individual GPS/camera scenarios, test duration and a native crash stack were not supplied; this confirmation does not establish broader field/UAT coverage or a native crash diagnosis.

## Camera POI overlays — 2026-10-18

Branch `feat/ar-poi-overlays` starts from `origin/main` at `f01fdbf` and extends the
verified foundation. It adds explicit nearby scans, three approximate portrait
camera labels, nearest-in-radius information, stable manual selection, a compact
list, on-demand details and a Place ID handoff to the existing map/Walk flow.
No backend, database, dependency or native configuration changes were made.
Existing local EAS edits in `app.json` are excluded from the feature commits.

Agent-run checks:

| Check | Result |
| --- | --- |
| `npm run check` | Strict TypeScript, zero-warning ESLint and 169 tests across 24 files passed |
| `npx expo install --check` | Dependencies up to date for SDK 57 |
| `npx expo-doctor` | 21/21 checks passed |
| `npm run check:android` | Android-only SDK/config/permissions/Maps injection/EAS APK profile assertions passed |
| `npm run export:android` | Metro/React Compiler/Hermes Android export passed, including official attribution image variants |

Focused tests exercise bearing wraparound/FOV, inclusive activation boundaries,
distance/direction priority and label collisions, actual camera screen selection,
manual selection through rotation, extra details and map handoff, denied camera
and location, uncertain/stale heading and GPS, independent watcher freshness,
stationary update configuration, empty/loading/failure/retry states and actual
EN/KO/JA resources. Request-cost coverage uses production query defaults and
covers movement, focus, foreground, remount, language change and invalidation.
Existing installed-SDK focus/startup and watcher cleanup regressions still pass.
Independent review identified missing provider credits on map handoff; a failing
regression drove forwarding handoff attributions. Its watcher-freshness concern
also received separate native sample timestamps and screen regressions.

All sensor, network and map UI boundaries in these tests are mocked. Configuration
introspection and Hermes export are not an APK build. No live Places/details,
walking route, phone camera/GPS/compass or visual layout test was performed for
this feature. The configured local environment was used by Expo tooling without
printing or committing credential values. See the [device checklist](ar-device-testing.md)
for field scenarios and the exact MVP sensor/projection limitations. Developer
device testing remains the next acceptance gate; client UAT is not established.

## Original external-validation limits and remaining field checks

- Supabase and Google credentials were not supplied (`.env` is absent). Hosted migrations, Edge deployment, real sign-in/registration/email delivery, Places/details, Maps tiles/native POI taps, and real walking routes have not been exercised.
- EAS project ID/build environment is not configured. No EAS cloud APK build, signing, installation or hardware validation occurred.
- `ANDROID_HOME` points to a missing SDK directory. Native Gradle/APK compilation was not run. Prebuild and introspection passed; Java alone does not provide an Android toolchain.
- Physical Android checks remain necessary for approximate/precise/denied permissions, GPS disabled/timeouts, compass absence/calibration/magnetic fallback, camera absence/start failure, foreground/background behavior, and layout/attribution visibility across screen sizes.
- Supply public product Terms of Use/Privacy Policy and review Google billing/quotas, key restrictions and data policies before distribution. Default Expo assets remain scaffold assets.

## Dependency advisory review

The locked SDK 57 dependency tree currently inherits advisories for [braces](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm), [decode-uri-component](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr), [node-forge](https://github.com/advisories/GHSA-86w9-cpqp-85rv), and [uuid](https://github.com/advisories/GHSA-w5hq-g745-h8pq). The npm count includes packages affected through those dependencies. It is not 30 independently validated application vulnerabilities. No repository-wide security scan or exploitability assessment was performed.

npm's suggested direct-package changes include Expo/React Native downgrades or another Expo SDK, contrary to the locked stack. No forced audit fix or broad overrides were applied. Review compatible upstream fixes and exposure before distribution; a green compiler/bundle is not an advisory clearance.

## Deliberately later work

No curated tourist catalog/restriction, verified destination assets/daytime previews, complete reviewed translations, spatial tracking, 3D engine, comprehensive POI database, admin portal or turn-by-turn navigation is implemented. The shared arbitrary-center Places contract and documented catalog integration point preserve both general discovery and future destination-centered supporting establishments. A future 500-meter destination filter remains separate from the 100-meter initial activation setting.

The corrected camera screen was exported after the regression fix. Subsequent backend-only key selection passed its tests, full TypeScript/lint suite and Deno checks. CI is configured to repeat the available checks on the PR; its result should be read from GitHub rather than inferred from this local report.

## Clean Explorer Home UI — 2026-10-18

Branch `feat/ui-home-map` starts from verified `origin/main` at `87db710`.
Work is isolated in `/tmp/argala-ui-home-map`; the owner's original checkout,
uncommitted `app.json` change and supplied kickoff folder remain untouched.
The [approved reference subset](design/clean-explorer/README.md) includes the
unmodified handoff documents and H01 PNG (SHA-256
`f9eedd8c3b5b8cfdd4b16635a975f787270fff0e2e91c927977df8290b1d47a5`).

Home now uses shared Clean Explorer tokens and native pill/circle actions,
floating Search Nearby/AR/Settings/Recenter controls, and a compact docked panel
with an explicit Show more/Show less action. The native Google map remains
mounted underneath. The panel displays actual selected-place and walking-route
content, localized states, location guidance and provider credits. It adds no
provider fields, backend changes, persistent result storage or dependencies.

| Agent-run check | Result |
| --- | --- |
| Baseline `npm run check` | Typecheck, lint and 169 tests across 24 files passed |
| Final `npm run check` | Typecheck, zero-warning lint and 193 tests across 28 files passed |
| `npm run check:android` | SDK 57 Android-only configuration, permissions, Maps injection and EAS profile assertions passed with a nonfunctional marker |
| `npm run export:android` | Metro/React Compiler/Hermes export passed; one Android bundle, approximately 4.5 MB |
| `git diff --check` | Passed |
| Reference comparison | H01 image opened and reviewed; copied PNG hash matches supplied source |

The new tests first reproduced absent primitives/controls/panel and missing
measured layout behavior, then passed with the implementation. Tests use the
real screen, actions, panel, i18next resources and production Query defaults,
mocking native/network boundaries. They cover action variants, busy/disabled
semantics, accessible labels and declared hit targets; unsearched/loading/empty/
error/retry/results states; long names and missing optional fields; route summary
and walking warnings; live error-key translation; selection/AR handoff; no paid
calls on expansion, collapse, pan, focus, foreground, locale changes, remount or
invalidation; and denied/disabled/approximate location feedback. Existing tests
cover explicit Search, POI selection, Walk, error fallbacks and recovery.

Independent whole-branch review found two panel issues. Two failing regressions
drove moving the heading/expansion action into the bounded ScrollView so a
104-unit panel cap cannot allocate all height to a fixed heading, and moving the
returned route summary/caution immediately after the destination before activation
metadata, repeat Walk and Close. The short-height check verifies scroll containment
and declared cap, not native layout at 150% font scale. Both regressions now pass.
Review reported no Critical or Minor issues; the two Important findings were fixed.

Android route fitting reserves the measured header and panel in `mapPadding`,
which also lifts native Google legal controls above the panel. The installed
`react-native-maps` Android implementation **adds** `fitToCoordinates` edge
padding to `mapPadding`, so fit calls supply only a bounded extra margin.
Changes in map/overlay dimensions refit an existing route without another paid
request; GPS updates alone leave the viewport stable. These tests verify native
props/commands, not the final Yoga geometry or Google camera animation.

Intentional differences from H01: Android system font and CJK glyph fallback
(no supplied Plus Jakarta Sans binary); existing protected-stack header and
AR/Settings entry points (future three-destination shell is excluded); explicit
expand/collapse instead of a decorative drag handle; actual Google tiles and
provider data. No categories, microphone, Saved/avatar interactions, sample
ratings/hours or static Lisbon artwork were added. The existing shared controls
on other screens and their presentation remain outside this UI pass.

**Device/visual acceptance remains pending.** Neither `adb` nor a local Android
emulator is installed in this environment; no before/after device screenshots,
configured APK build/install, live provider calls or outdoor tests were performed.
H01 comparison at matching viewport, normal/150% text, Korean/Japanese long labels,
short/multiwindow screens, insets, native Google attribution visibility and touch
reachability requires a real Android run. Manually exercise Search/no results,
native POI tap/details failure, AR return/selection, Walk/no route, panel expansion,
location denied/disabled/approximate and background/foreground transitions before
client demonstration. Passing tests and export do not establish UAT.

Packages and native configuration did not change, so SDK dependency checks,
Expo Doctor and Edge/limiter checks were not rerun for this UI-only change.
## UniWind / HeroUI infrastructure — 2026-10-18

Phase 1 starts at stable main `69bebee`; PR #6 is unmerged. See [integration architecture and component mapping](ui-infrastructure.md). Product screen layouts, paid request flows, sensors and backend code remain unchanged.

- Baseline: `npm run check` passed typecheck, zero-warning lint and **169 tests / 24 files**.
- Focused regression: EAS app-config metadata test failed before preservation of `config.extra` and passed afterwards; environment override remains supported.
- Showcase tests use the actual installed HeroUI components and actual locale resources with native runtime boundaries replaced. They cover selection/reset, accessible selection/disabled/busy state, visible loading labels, Korean/Japanese language changes and development/release/flag access combinations. They do not assert native rendering from mocked output.
- `npm run check` passed typecheck, zero-warning lint and **179 tests / 26 files**.
- `npx expo install --check`: dependencies up to date.
- `npx --yes expo-doctor`: **21/21 checks passed**.
- `npm run check:android`: SDK 57 Android-only configuration, foreground/camera permissions, blocked background/audio permissions, native Maps injection and EAS APK profiles passed.
- `npm run export:android -- --max-workers 2`: Android Metro/Hermes export passed with the official UniWind transformer and actual HeroUI showcase imports.
- Independent review identified an unconverted third-party SafeAreaView `className`; explicit UniWind wrappers now adapt both the showcase SafeAreaView and gesture root. No other Critical/Important findings were reported.
- **Real Android development APK build passed** on EAS (`developmentClient: true`, SDK 57, including native SVG and bundled font resources): [844de55b-febb-4247-a485-05d2b813145e](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/844de55b-febb-4247-a485-05d2b813145e). [Installable APK](https://expo.dev/artifacts/eas/T3IyZC5L4RCe4mf3qf8IXIBhX6IrFmissnpLbRmNhfo.apk). The native configuration was uploaded during implementation; it matches the final PR, and the development client loads current JavaScript from Metro.
- Android runtime verification is **pending**: EAS Simulator reports unavailable for this account. A temporary local Android 15/API 35 AOSP emulator setup was attempted, but boot failed before installation because the emulator required a 7372.80 MB userdata partition with only 5708.46 MB available. The temporary SDK/AVD/downloads were removed. No Android screenshots or successful installation/interaction are claimed.

The successful development APK build establishes native compilation; it does not establish device layout, TalkBack, CJK fallback, 150% text, pressed animations or scrolling. Those showcase scenarios still need installation and runtime testing. Live Google/Supabase, Maps, permissions, GPS, camera, heading and routes also remain field-test work; the diagnostic does not exercise them. No Edge changes were made, so Edge/limiter-specific checks were not rerun.

### Runtime color regression — 2026-10-19

The owner reported a missing `--color-accent-hover` warning and Reanimated's
`Invalid color value: "invalid"` error while testing PR #8. Installed HeroUI
1.0.10 reads that variable in Button's highlight animation and returns `invalid`
when UniWind cannot resolve it. Our non-static CSS override removed the imported
theme's static flag, allowing Tailwind to omit the hook-only variable.

A regression compiles the actual global CSS and library imports using UniWind's
installed Tailwind compiler, without utility candidates. It failed before the
fix because `--color-accent-hover` was absent. It now checks the approved pressed
green, soft colors, dependent primitives, route blue and the other Button runtime
color declarations. Project tokens use `@theme static`; HeroUI overrides use
`@theme inline static`. Component/native mocks remain distinct from this real
compiler check.

`npm run check` passed typecheck, zero-warning lint and **180 tests / 27 files**.
`npm run export:android -- --max-workers 2` passed Metro/Hermes compilation.
No dependencies or native configuration changed, so the existing Phase 1
development APK can load this fix after restarting Metro with a cleared cache.
The reported Android crash still needs an owner retest of the corrected bundle;
these compiler results do not establish successful device rendering.

## Home Map HeroUI rework — 2026-10-19

This is a review stack on infrastructure PR #8, continuing PR #6 without merging either PR. Home actions use actual HeroUI Native Button, Surface, Card, Chip and Spinner components with Ionicons and UniWind utilities. `global.css` owns the visual tokens, including the native route-area color; custom primitives and the TypeScript token theme are removed. The only sheet dependency added is JavaScript `@gorhom/bottom-sheet` 5.2.14 with its JavaScript portal dependency; existing native peers and font configuration match the successful Phase 1 development APK.

Regressions use actual HeroUI components, actual EN/KO/JA resources and production Query defaults. Native sheet/animation/map drivers and provider requests are mocked. They cover:

- Explicit Search/selection/Walk costs across focus, foreground, remount, language changes, invalidation and recovery; expansion makes no paid call.
- Full-details action hidden after success, restored after cache reset or a failed/summary-only selection, and removed after explicit recovery. The equivalent AR action is guarded; a requested new language still works.
- Accessible disabled/busy/expanded state, visible long names, truthful empty/loading/error/results/route states, warnings and attribution.
- Native sheet positions update Google credit padding while route fitting waits for settled geometry. Resizing an expanded sheet at the same native index and returning to the same index inside the update interval both retain correct final padding.
- The SDK's English handle node is excluded from TalkBack; Korean/Japanese expansion uses the translated real button. The entire heading/content remains scrollable in a short panel.

The duplicate-details regressions failed before the guards. Independent review found the expanded-resize bug and untranslated SDK handle; focused regressions failed before fixes and passed afterwards. No Android runtime result is inferred from these mocks. Owner has agreed to install and check the development APK; no completed device result or screenshots have been supplied yet. Live Maps/provider/permission/GPS/camera/heading/routes field checks remain pending.

Final local checks for this rework:

- `npm run check`: typecheck, zero-warning lint and **205 tests / 28 files** passed.
- `npx expo install --check`: dependencies up to date; `npx --yes expo-doctor`: **21/21** passed.
- `npm run check:android`: SDK 57 Android-only config, permissions, native Maps injection and APK profiles passed.
- `npm run export:android -- --max-workers 2`: final Android Metro/Hermes export passed (**2542 modules**, 6.9 MB bundle).
- `git diff --check`: passed.

The real EAS development APK success is recorded in the preceding infrastructure section. This rework adds no native module or native configuration, so it can run against that APK with current JavaScript from the Home branch's Metro server. No Edge changes were made; Edge/limiter-specific checks were not repeated. APK installation, device rendering, TalkBack, drag/scroll interaction, enlarged/CJK text and live integrations remain unverified until the owner supplies device results.

After carrying the runtime color fix from PR #8, the compiler regression also
checks the hook-only route-area color. Compiling the original declarations
without utility candidates omitted both route tokens; the static theme retains
them. `npm run check` passed typecheck, zero-warning lint and **206 tests / 29
files**. `npm run export:android -- --max-workers 2` passed again. Device retesting
of the corrected bundle remains pending.

### Bottom-sheet development invariant — 2026-10-19

After PR #8 was merged, the owner reported PR #6 failing with
`'containerHeight' is deprecated, please use 'containerLayoutState'.`
Gorhom 5.2.14 still types the deprecated prop, but its development validator
throws when it is supplied. The native sheet test double previously skipped
that validator and concealed the incompatibility.

HomePlaceSheet now supplies the supported shared `containerLayoutState`.
Map-height changes update the height while retaining SDK-measured offsets.
The test boundary runs the installed library's actual JavaScript prop validator,
with gesture/animation drivers mocked. A new regression reproduced the exact
invariant before the fix and passes afterwards, covering layout-state identity,
height changes and offset preservation. Existing map geometry tests now consume
the current layout API.

The reported duplicate-details review case is already guarded by
`detailsLoaded={!!details.data}`, the hidden recovery action after success and
the `onDetails` data guard. Existing real-screen regressions pass for expansion
without another paid request, explicit recovery after cache reset, and recovery
from a failed summary-only selection. No request-policy change was needed here.

- Targeted sheet/map regressions: **42 tests / 2 files** passed.
- `npm run check`: typecheck, zero-warning lint and **207 tests / 29 files** passed.
- `npm run export:android -- --max-workers 2`: Android Metro/Hermes export passed.
- No dependency or native configuration changes; another APK build is unnecessary
  for this fix. Android rendering, sheet drag/resize, attribution placement and
  live provider interactions still need an owner retest of the corrected bundle.

### Android Maps padding startup race — 2026-10-19

The owner supplied a recurring native `NullPointerException` in
`MapView.applyBaseMapPadding` through the Fabric `setMapPadding` setter during
map initialization. Installed Maps 1.27.2 forwards `mapPadding` before readiness;
its Android method defers for zero-sized layout but dereferences `map` without a
null check once layout has a size. Home supplied padding immediately, and local
header/sheet measurements could update it before `GoogleMap` initialization.
This matches the supplied stack and explains the startup ordering dependency.

Home now omits the native padding prop until the current map instance reports
`onMapReady`. Local measurements continue, and readiness applies their latest
values. A location-driven map remount resets that gate. No timeout, paid request,
native patch or dependency change is introduced.

Two real-screen regressions failed before the fix because padding was sent
before native readiness. They now pass for delayed initialization, header/sheet
layout updates, foreground return, latest padding after readiness, continued
padding updates and location-driven remounts. They assert no incidental paid
requests. Native Maps is mocked, so they verify dispatch timing rather than
executing the Android Java code.

- Targeted map tests: **31 tests / 1 file** passed.
- `npm run check`: typecheck, zero-warning lint and **209 tests / 29 files** passed.
- `npm run export:android -- --max-workers 2`: Android Metro/Hermes export passed.
- The existing development APK can load this JavaScript fix. Repeated cold
  launches and navigation back to the map still need a phone retest; no native
  crash recovery or live Google integration result is claimed from these checks.

### POI Details screen — 2026-10-19

Implemented from latest upstream `main` (`da2ef4e`, PR #9 merged), using the
owner-supplied implementation package and both exported P01/P02 PNG/HTML
references. See [the execution plan](superpowers/plans/2026-10-19-poi-details.md)
and [presentation decisions](design/clean-explorer/PLACE_DETAILS.md).

One protected parent-stack Details screen is reachable through explicit View
Details actions on Map and AR. It reads the existing in-memory selection and
language-keyed details queries. Only explicit Load Details recovers missing or
evicted full content. Back preserves the source tab. Directions / Map / AR
return through the existing tab navigator, and Map centers a handoff only after
native readiness. Directions still requires a second, explicit **Get walking
route** tap on Map; this PR does not implement one-tap route preview.

The presentation uses HeroUI Native, UniWind and the existing `global.css`
tokens. It shows real name, optional address/description, destination coordinates,
Google Maps branding and supplied third-party credits. It owns no location
watcher and asserts no user distance from retained Map/AR samples. A future
approved-image slot is tested with clearly synthetic fixtures; no runtime
photograph or unsupported provider metadata was added. AR also retains credits
when displaying a handoff without nearby results.

Validation performed:

- Baseline `npm run check`: **221 tests / 30 files**, typecheck and lint passed.
- Task-specific failing tests were observed for the missing page, sparse content,
  entry actions, navigation, incoming AR selection, Map readiness/centering and
  handoff-only AR attribution, followed by passing targeted suites.
- Final `npm run check`: **264 tests / 31 files**, typecheck and zero-warning lint
  passed.
- `npm run check:android`: passed configuration introspection.
- `npm run export:android -- --max-workers 2`: passed Android Metro/Hermes export.
  Metro printed the existing NO_COLOR/FORCE_COLOR environment warning.
- `git diff --check`: passed.

Regressions use real HeroUI components, actual EN/KO/JA resources, the shared
QueryClient defaults and real error mapping; native and network boundaries are
mocked. They cover cached/cold/evicted content, malformed IDs, optional media
and image failure, long names, optional sections, summary retention during
loading/failure, duplicate action guards, localized known/unknown errors and
recovery, third-party links and sanitized link failures, refocus, foreground
return, reconnect, invalidation, locale changes and remount without incidental
paid requests. Installed SDK Stack/Tab reducers and route payload traversal
verify source-tab Back behavior and returning to the existing parent tabs.
Existing permission, sensor startup/readiness, camera and routing suites remain
part of the full check.

Android device verification **was not performed**: `adb` is unavailable and no
Android handset appeared in the local USB inventory. No new APK was built or
installed. No GPS, compass, camera, native Maps, live Google/Supabase, TalkBack,
large-system-text or pixel-level rendering result is claimed. The exported
references were compared to the component hierarchy and supported data, not to
an Android screenshot of this implementation.

Outstanding device acceptance, using configured providers and a real account:

- Map → selected POI → Details → Back; AR → selected POI → Details → Back.
- Name-only, address/description, cold/evicted data, loading and error recovery;
  EN/KO/JA, long names, enlarged font, TalkBack order and at least 48-unit targets.
- Directions → Map → explicit Walk; Map/AR switching and foreground return with
  no duplicated scan/details/route calls; selected remote POI centering.
- Permission denial/revocation, stale GPS and heading, camera lifecycle and
  off-map Google/third-party attribution visibility and links.

No dependency, provider schema/field mask, Edge function, limiter migration,
native configuration or persistent provider-content storage changed. Edge,
limiter, dependency doctor and APK checks were therefore not rerun for this
JavaScript feature; CI still runs the repository's configured checks.

Independent read-only whole-branch review approved the PR with no findings and
separately passed typecheck, zero-warning lint and **109 tests** across Details,
AR, Map and app-shell suites. [PR #10](https://github.com/mjfelecio/ARgala/pull/10)
is open against `main`; native acceptance remains pending and no merge was done.

### Walking Directions / Route Preview — 2026-10-19

Implemented the owner-supplied compact R01 kickoff on
`feat/walking-route-preview`, based on upstream `main` at `a84c215` (PR #10
merged). See the [execution plan](superpowers/plans/2026-10-19-walking-route-preview.md)
and [presentation/cost decisions](design/clean-explorer/ROUTE_PREVIEW.md).

Details **Get Directions** now opens a protected parent-stack walking preview
in one tap. A single-use transient intent authorizes one request only after a
fresh foreground position and healthy continuous watcher sample. The session
observer stays disabled for paid work; remount can reuse a result but cannot
inherit acquisition authority. Explicit retries create a fresh intent. Auth
clearing revokes sessions and prevents late responses from restoring results.
Home **Get walking route** stays functional; **View Route** reuses the completed
route and original submitted origin with zero new requests. Back to the same
POI preserves Home's route. No Edge, provider schema, limiter, dependency, native
configuration or persistent-storage changes were made.

Checks performed:

- Baseline `npm test`: **264 tests / 31 files** passed.
- Test-first failures were observed for the absent handoff/map, delayed-GPS
  acquisition, duplicate/lifecycle cost boundaries, retry/error recovery,
  Details/Home navigation, native loading state and synchronous adapter failure;
  targeted suites passed after implementation.
- Final `npm run check`: typecheck, zero-warning lint and **322 tests / 34 files**
  passed. The directions suites include **58 tests / 4 files**. The affected
  Directions/Map/AR/Places run before final presentation additions passed
  **183 tests / 12 files**.
- `npm run check:android`: passed SDK 57/Android-only configuration introspection,
  permission exclusions, Maps injection and EAS APK-profile checks.
- `npx expo install --check`: passed, dependencies up to date.
- `npm run export:android -- --max-workers 2`: passed Metro/Hermes Android export.
  This is a JavaScript/assets export, not an APK build.
- `git diff --check`: passed.

Tests use actual locale resources, real HeroUI components and the application's
QueryClient defaults. They exercise single-use/expired/invalid claims, clearing
and changed-target handoffs, captured-origin reuse, delayed/stale/inaccurate GPS,
watcher failure, permission denial/services/timeout, resume ownership, bare URLs,
rapid duplicate actions, pending/success/error remounts, locale/invalidation/
reconnect/refocus, explicit retries, known/unknown sanitized errors, malformed
polylines, actual warnings/credits, missing address, long names, measured dock/
short viewport/safe areas, native readiness/reset, Fit/Recenter and Back. A
lifecycle suite uses the installed Expo SDK focus hooks, pending navigation
readiness and real location hook with native/network boundaries replaced; it
covers full startup timeout and permission-activity foreground transitions.

The approved R01 PNG was inspected. The implementation follows its compact
header/map/rounded-dock hierarchy, with intentional differences documented in
ROUTE_PREVIEW.md: real map/native pins, no terrain claim or screenshot map
artifacts, localized metric wording, actual caution/warnings, a fixed scrollable
dock, and no Share/Profile controls. No native screenshot comparison is claimed.

Android device/UAT: **NOT TESTED**. `adb` is unavailable; no APK was built or
installed in this run. Live Google/Supabase calls, physical GPS/compass/camera,
Android rendering, actual legal-label placement, native pin colors, TalkBack,
rotation and 150% system-text usability remain unverified. Component geometry
checks do not substitute for that evidence. Run the recorded Android acceptance
scenarios with configured providers and a real account before demonstration.
Edge/limiter checks and Expo Doctor were not rerun because no server, native
configuration or dependencies changed.

Independent whole-branch review identified two important issues, both corrected
with regressions observed RED→GREEN: native padding could exceed a short
viewport after actual controls measurement/resize, and later POI details could
replace the submitted route destination. Controls now share a horizontal row,
native padding is bounded, fitting waits for dock resize measurements, and the
submitted destination is retained separately from current place metadata.
Additional RED→GREEN tests enforce wall-clock freshness at the paid-call boundary
and prevent an older waiting screen from spending a replacement owner's intent.
The full check and Android export were rerun after this fix pass. No reviewer
findings were deferred; device limitations above remain unchanged.

[PR #11](https://github.com/mjfelecio/ARgala/pull/11) is open against `main`
on `feat/walking-route-preview` and remains unmerged. Local final checks above
passed; GitHub validation was queued at handoff. No credentials or supplied
untracked kickoff packages were committed.

### Walking preview review correction — session-gated GPS

Confirmed that the unconditional location hook started permission/service work
and high-accuracy GPS for missing, invalid, expired or consumed preview links,
even though paid Routes calls were already prevented. Added an optional location
hook enable gate (default true for existing Map/AR consumers) and derive it from
the claimed preview session. Dead links, unconfigured Maps, expired waiting
sessions and remounted unspent sessions now remain local without permission
checks or watchers. Explicit route retry can re-enable sensors; pending/completed
previews retain the live marker and Recenter. Inactive sessions no longer show
misleading GPS loading/retry copy.

Nine regressions were observed failing before their fixes, using the real
location hook and installed Expo focus hooks with delayed navigation readiness:
five dead-link forms across focus/resume/remount, missing Maps configuration,
expiry with delayed native setup cleanup, unspent-session remount/retry, and
fresh ownership after failed acquisition/retry. The latter prevents a retained
pre-disable fix from bypassing renewed permission/watcher startup.

Validation: `npm run check` passed typecheck, zero-warning lint and **331 tests /
34 files**. The affected Directions/Location run passed **125 tests / 10 files**.
`npm run export:android -- --max-workers 2` and `git diff --check` passed.
No native configuration, dependencies, server contracts or translations changed.
Physical Android permission activities, GPS, live providers and UAT remain
**NOT TESTED**. The fix is a follow-up on unmerged PR #11.

### AR Camera Clean Explorer presentation — 2026-10-19

Base: merged Walking Directions on `origin/main` (`3210fe6`), branch
`feat/ar-camera-ui`. Immersive header, bounded selected/unselected badges and a
compact expandable nearby dock retain the existing camera/location owner and
explicit Places actions. Details/Map preserve transient selection; Directions
creates one single-use intent and reuses the existing fresh-GPS route preview.
[Design notes](design/clean-explorer/AR_CAMERA.md) document reference deviations,
component boundaries and native geometry styles.

Focused tests exercise the real AR screen, HeroUI components, TanStack Query
production defaults and locale resources. Native camera, GPS, sheet driver and
network boundaries are mocked. Regressions cover the sole header/Map return,
true-heading fallback, font-scaled bounded labels and stable CJK IDs, compact
peek/gesture/explicit expansion, selection changes and delayed measurement,
credits outside the sheet, camera failure/retry, short viewport resize, loaded
and failed details, single-use Directions/double-press gating, and no paid calls
on focus/resume/movement/language changes/remount. The AR-to-route integration
executes the real preview hook and verifies exactly one walking request; existing
installed-SDK focus-hook and delayed navigation-readiness regressions also run.

`npm run check` passed typecheck, zero-warning lint and **346 tests / 36 files**.
The targeted AR run passed **62 tests / 5 files**. `npm run check:android`,
`npm run export:android -- --max-workers 2` and `git diff --check` passed.
Compact unselected-badge geometry was observed RED→GREEN before this final run.

Android device/UAT: **NOT TESTED**. No `adb` executable is available; no APK was
built or installed, and no native render screenshot was captured. Live providers,
physical GPS/compass/camera, TalkBack, native gesture/hit behavior, rotation,
large text and outdoor direction accuracy remain pending the acceptance cases
in AR_CAMERA.md. Metro/Hermes export and mocked layout checks are distinct from
that evidence. No server contract, native configuration, dependency or SDK
changes were made; Edge/limiter checks, Expo install compatibility and Doctor
are left to the PR workflow rather than rerun locally for this UI pass.

Independent review found a native sheet startup race and loss of expanded state
when a short viewport temporarily has one detent. Both were reproduced RED→GREEN.
The sheet now carries its requested index through the native prop, preserving
logical expansion independently of geometric clamping. The native test driver
uses the installed SDK's reactive-index hook and drops pre-readiness imperative
requests, which the previous immediate driver masked. The corrected AR/navigation
run passed **72 tests / 6 files**; full checks and Android export were rerun.
No review findings were deferred. Physical-device limitations above remain.

### Featured Destinations — 2026-10-20

Base: `origin/main` `be3971b` (merged AR Camera PR #12). Branch:
`feat/featured-destinations`. The supplied kickoff SRS §3 was inspected directly;
D01–D09 are provisional names, with no approved geographic or tourist content.
[Destination notes](design/clean-explorer/DESTINATIONS.md) record the per-field
approval contract, readiness table, visual deviations and Home-map handoff gate.

The protected catalog and destination pages browse without location/camera
ownership. Approved bundled photos support credits, exact photo counts,
fullscreen close/Android Back and translated empty/error states. Approved copy
and photo metadata fall back per field to visibly labeled English. Actual
runtime records have no media or copy, so all nine show honest empty states.

Explicit nearby search uses the independently approved destination center and
fixed 500 m radius, filtering exact unrounded distances before display rounding.
Results retain provider IDs, linked attribution and the 20-result limitation.
No optional user GPS distance is added. Directions requires an independently
approved visitor entrance, creates one transient intent and uses the existing
fresh-GPS walking preview. Curated details return to the catalog; curated IDs
never enter Google details or Home's Google selection path. Destination-centered
Home-map handoff is deferred, with no inert action in the UI.

Automated coverage uses the real screens/components, actual EN/KO/JA resources,
production Query defaults, route-preview hook, and installed Router route-tree,
path parser, validator and stack reducer. Native rendering, sensors and network
are mocked. Synthetic complete-content fixtures are test-only. Regressions cover
all nine deep links, invalid IDs, no-GPS/no-Maps Home entry, 499/500/500.1/501 m
eligibility, disabled paid-query observers, errors/explicit recovery, language
changes, foreground/refocus, reconnect, invalidation, remount, cache eviction,
offline attempts and authentication cache clear. Rapid navigation/search/direction
presses do not duplicate their respective actions.

Nearby selection exposed a shared zero-cache-lifetime race before details
mounted. Both Nearby and Route Preview reproduced it; `setPlaceSelection` now
sets transient retention before storage for all producers. Delayed navigation,
expiry and auth clear are tested. Independent review then found direct-detail
Back skipping the catalog and missing English fallback markers on unselected
thumbnails. Both were reproduced RED→GREEN. The catalog now has its own anchored
stack, testing native Back through catalog to Explore even for unknown IDs.
No review findings remain deferred.

`npm run check` passed typecheck, zero-warning lint and **425 tests / 43 files**.
The review-fix run passed **83 targeted tests / 4 files**. `npm run check:android`
and `git diff --check` passed. `npm run export:android -- --max-workers 2` passed
the final Metro/Hermes export after both review fixes. One earlier suite run overlapped Metro export and
hit default test timeouts in existing Map/AR/Edge tests; the isolated 421-test run
and subsequent final 425-test run passed without changing timeout settings.
`npx expo customize tsconfig.json` regenerated ignored local route declarations;
it produced no tracked config change. No SDK, dependency, native configuration,
Edge implementation or migration changed, so install compatibility/Doctor and
Edge/limiter-specific commands were not rerun locally.

Android device/UAT: **NOT TESTED**. No `adb` executable is available; no APK was
built or installed and no Android render screenshot was captured. Physical
Back/gallery interaction, long text/CJK at 150% font scale, sign-out navigation,
permissions, live credited Places results, real visitor entrances, GPS freshness
and live Google/Supabase integration still require a configured device and
client-approved content. Native Map/camera/compass behavior is not established
by a component mock, configuration introspection or Metro export.

All nine sites still need approved names, centers, accessible entrances, copy,
daytime assets/rights and content translations. Name variants Janagdan/Hanagdan
and Alto/Alta remain unresolved. The application journey is reviewable, but
content-complete nine-site field UAT remains blocked on those approvals.

## W01 Welcome and language selection (2026-10-20)

PR #13 was confirmed merged before branching from `origin/main` at `81965ff`.
The supplied kickoff design, implementation plan and corrected HTML (trailing whitespace normalized)
are preserved in `docs/design/clean-explorer/WELCOME.md`,
`docs/superpowers/plans/2026-10-20-welcome-language.md` and
`docs/design/clean-explorer/references/welcome-stitch-reference.html`.

New unauthenticated installs enter `/welcome`; returning users enter Sign In,
and restored sessions retain the authenticated app. Root guard composition
waits for restoration and preserves existing setup/auth recovery. Completion
saves language through real SettingsProvider with the existing radius, then
commits `argala.onboarding.v1`. An incomplete value in that same key prevents a
partially saved language from becoming a false legacy migration on restart.
Legacy migration leaves the old preferences bytes unchanged. Authenticated
bypass survives same-process sign-out even if its best-effort marker write
fails. Unauthenticated storage failures use localized explicit recovery.

Automated onboarding coverage uses real SettingsProvider, i18next with actual
EN/KO/JA resources, HeroUI components, production Query defaults, and installed
Expo Router protected-child filtering, path parser, validator and stack reducer.
Native rendering, storage and auth snapshots are mocked boundaries. Cases cover
new/completed/legacy/corrupt records, pending-marker restarts, every write-failure
stage, explicit retry, radius preservation, rapid presses, delayed auth/reads,
stale results/unmount, selected radio semantics, local preview, localized error
and recovery, sign-out, protected private deep links and removal of Welcome Back
history. Mount/refocus/foreground/reconnect/locale/remount tests assert no query,
network, sensor permission or watcher work. UI tests first failed against the
empty route scaffold; provider and pure-helper tests first failed before their
modules existed, then passed with implementation.

`npm run check` passed typecheck, zero-warning lint and **471 tests / 47 files**.
`npx expo install --check` passed (dependencies up to date), `npx expo-doctor`
passed **21/21** checks, and `npm run check:android` passed. `npm run export:android -- --max-workers 2` passed the Metro/Hermes
Android export (7.1 MB bundle). `git diff --check` passed. Independent
whole-branch review of `81965ff..fdbf491` found no Critical, Important or Minor
issues. The reviewer did not rerun checks or claim Android device verification. No SDK,
dependency, native configuration, Edge implementation or SQL migration changed;
Edge/limiter checks were not rerun for W01.

Android APK/device/UAT: **NOT TESTED**. No `adb` executable/device is available;
no APK was built or installed and no native render screenshot was captured.
The screen uses deliberate original green/mint vector scenery. The reference's
remote Google-generated image is not bundled or fetched, and the corrected PNG
was invalid. Approved photo rights/provenance and a valid screenshot are still
needed for photographic/pixel-parity work.

Before client UAT, exercise on a configured Android build: clear storage/fresh
install; all three choices then Continue; restart skips Welcome; legacy valid,
empty and malformed preferences; restored session and later sign-out; preserve
default/custom AR radius; offline launch; injected storage read/preference-write/
marker-write failures and explicit retry; process restart after partial save;
private destination/details/directions deep links; gesture and three-button Back;
small phone and 150% font scale with CJK; TalkBack selection/busy/errors; continuous
bottom safe area and native system bars. Check no camera/GPS prompt or paid
provider request while interacting with Welcome. Live Supabase/Google, GPS,
compass, Maps, camera and routes remain subject to the existing field UAT needs.

## AU01/AU02 authentication UI — 2026-10-20

Implemented on `feat/auth-clean-explorer-ui` from latest `origin/main` at
`84d1dee` (merged PR #14). The supplied approved design, implementation plan,
HTML and valid 706×1600 Sign In/Create Account PNGs are preserved under
`docs/design/clean-explorer/auth-kickoff/`. See
[authentication design and deliberate variations](design/clean-explorer/AUTHENTICATION.md).

Both modes retain the existing `/sign-in` route and use real installed HeroUI
Native fields and buttons with UniWind utilities and existing CSS tokens. The
original Welcome SVG is shared without changing its language/persistence flow.
A modest mint scenic hero sits above a growing white Surface through the bottom
safe area; there is no floating mint gap. Native logical-unit typography,
scrollable keyboard-aware composition and wrapping content replace reference
pixel measurements. The generated sample photograph, populated sample email,
Create Account drag handle and back affordance are deliberately absent; Welcome
completion removes the only plausible unauthenticated return destination.

Supabase submission, schemas, auth-error codes, restoration provider, root guard,
onboarding provider, route files, native config and dependencies remain intact.
Only email is trimmed; passwords remain unchanged, including spaces. Sign-in
accepts any nonempty password; registration retains 8–128 characters. A new
synchronous guard prevents repeated calls and mode changes during pending submit.
Successful signup without a session clears password and displays localized email
confirmation; actual session state remains responsible for protected navigation.
Busy/errors/validation/confirmation and new labels render from EN/KO/JA resources.

TDD evidence: shared scenic/credential interfaces first failed before their files
existed. A behavioral test against the old real screen demonstrated **two auth
calls from two presses before React flushed busy state**, then passed with the
ref guard. Expanded real-screen tests first failed on duplicated sign-in/signup
calls and missing field error styles; layout tests first failed on missing locale
headings and keyboard composition. Tests use real HeroUI Native, actual SDK
AuthApiError/AuthWeakPasswordError/AuthRetryableFetchError classes, actual locale
resources and i18next. Native rendering and Supabase are mocked boundaries.
Coverage includes normalization, registration length limits, failed credential
retention, busy inputs/toggle/mode switch, explicit retry, known/unknown failure
localization and language changes, no-session confirmation and re-entry, session
response handling, mode-specific copy, safe-area/scroll composition and no auth
submission on mount/language change/remount. Existing Welcome and root navigation
regressions pass. Pre-review focused auth/onboarding run: **87 tests / 8 files passed**.
The review-fix credential-field run passed **8 tests**, including the new
regression for typography on actual HeroUI Label.Text.

Final checks:

- `npm run check`: passed typecheck, zero-warning lint, **497 tests / 49 files**.
- `npx expo install --check`: passed, dependencies up to date.
- `npx expo-doctor`: passed **21/21** checks.
- `npm run check:android`: passed existing Android configuration assertions.
- `npm run export:android -- --max-workers 2`: passed Metro/Hermes Android export,
  **7.1 MB** bundle. This is not an APK build.
- `git diff --check` and `git diff --check 84d1dee..HEAD`: passed.

No Edge function, limiter or migration changed, so Edge/limiter checks were not
rerun for this UI work. No additional network or paid provider path was added.

Android APK/device/UAT: **NOT TESTED**. No `adb` executable is available; no APK
was built or installed, no native screenshot captured, and no live Supabase auth
was exercised. The reference PNGs were inspected, and composition was checked
against the approved spec; no rendered Android pixel comparison is claimed.
Before client UAT, verify keyboard and action reachability on both modes; short
screen and 150% text; EN/KO/JA glyphs/wrapping; TalkBack labels/status/busy state;
show/hide and autofill; rapid presses; offline error/retry; live signup/no-session
email confirmation; restoration, protected Back and sign-out; safe areas and
system bars. Existing Google/GPS/compass/camera/routes field-validation needs
remain unchanged.

Independent review of `84d1dee..6f63147` found no Critical/Important defects and
two minor issues. Both were corrected before publication: font classes now target
HeroUI Label.Text, with a regression that failed before the fix and passed after;
the shared scenery file's extra EOF blank line was removed. After these changes,
`npm run check` passed **497 tests / 49 files**, typecheck and lint; the
Metro/Hermes Android export passed again (7.1 MB), and the whole-branch whitespace
check passed. No findings were deferred. The reviewer did not rerun the suite
or claim native device validation.

## Profile & Settings — 20 October 2026

Implemented S01 from the owner's kickoff against `main` at `3a3f770` (PR #15
confirmed merged). The Profile tab and parent `/settings` route share one content
surface. Navigator reducers retain the originating tab through stack Back, while
Profile and stack Settings each suppress their redundant native header. Existing
SettingsProvider persistence, preferences schema, auth/session provider and
protected navigation remain authoritative. No dependency, native configuration,
Edge function or provider request path changed.

The real HeroUI controls share an explicit draft, including non-preset integer
radii such as 123 m. Save is disabled for pristine/invalid/pending drafts and
suppresses repeated presses synchronously. Tests cover actual storage writes,
success after completion, failure/retry, locale changes, abandonment on blur,
external preference changes, pending Save across blur/refocus and route unmount,
known/unknown sign-out failures, real account/version and missing-data fallbacks,
cache clearing/protected Sign In after sign-out, device Settings failure/recovery,
localized Back, and zero network/sensor/permission work through local lifecycle
events. Tests use actual locale resources, HeroUI components, SettingsProvider,
AuthProvider, RootNavigation and the installed Expo Router focus hook, with
native/storage/Supabase/navigation-renderer boundaries replaced.

TDD evidence: route tests failed on the missing shared entries and duplicate
headers; old-screen integration tests failed on pristine/invalid Save, repeated
writes, external-save synchronization, retained success after new edits and
abandoned tab drafts. Account/actions tests initially had 7 failures; literal
Korean/Japanese Back and device-error assertions exposed missing resources.
These now pass. The original settings locale tests were moved/expanded into
`profile-settings-flow.test.tsx`.

Independent review found one important regression: icon/theme imports in shared
location status prevented two existing native lifecycle suites from collecting.
The themed device-settings rendering now lives in the settings feature, with an
optional render callback reusing the existing action. The reviewer reran both
location suites: **39 tests passed**, with no remaining Critical/Important
findings. Its suggested delayed-save coverage was added. Full lint also caught
React compiler purity/effect violations; draft synchronization now uses conditional
derived state, and ref/fixture writes occur outside rendering.

Final verification:

- `npm run check`: passed TypeScript, zero-warning ESLint and **534 tests / 51 files**.
- `npx vitest run src/features/settings src/features/location/location-status.test.ts src/features/location/permission-lifecycle.test.ts`:
  **80 tests / 6 files passed**.
- `npx expo install --check`: passed; dependencies are up to date.
- `npx expo-doctor`: **21/21 passed**.
- `npm run check:android`: passed the existing Android configuration assertions.
- `npm run export:android`: passed Metro/Hermes export. Repeated after the final
  code corrections with `npm run export:android -- --max-workers 2`: passed,
  **7.2 MB** Android bundle. This is an export, not an APK build.
- `git diff --check origin/main`: passed, including supplied-reference whitespace
  normalization. The root checkout and its untracked kickoff archives are unchanged.

No Edge/limiter/migration changes were made, so those checks were not rerun.
No Android APK was built/installed, no native screenshot captured and no live
Supabase/Google/GPS/compass/camera/route testing performed. `adb` is unavailable.
Native layout, keyboard, TalkBack, 150% fonts, small-screen/CJK wrapping and
system insets remain **unverified on device**. The renderer tests do not run
native layout and cannot establish visual fit. See the concrete Android checklist
and intentional Stitch differences in
[Profile & Settings](design/clean-explorer/PROFILE_SETTINGS.md). Completion of
screen implementation does not establish integrated field readiness or UAT.

## UAT refinement — sensor diagnostics (2026-10-20)

Removed development-only camera/location JSON panels and the temporary sensor-startup trace. User-facing GPS, permission, accuracy, compass and tracking recovery remain in their existing paths. Regression tests exercise development-mode camera permission guidance and GPS loading/timeout without diagnostic fields. Targeted camera, AR discovery and location tests pass (72 tests); lint/typecheck are recorded with the batch results below. Camera/GPS behavior on an Android device remains unverified in this refinement session.

## UAT refinement — compact Home chrome (2026-10-20)

The brand header uses one line and a 56 dp minimum instead of 64 dp. Floating controls use two 48 dp rows with one 8 dp gap and 16 dp vertical padding (120 dp), replacing three rows with two gaps (176 dp). At default text size with both rows fitting, combined chrome drops from 240 to 176 dp: approximately **64 dp reclaimed**, excluding unchanged safe-area insets. This is a code-derived comparison, not a device measurement; long translations and scaled fonts can wrap. Recenter retains a localized accessibility label and a 48 dp icon target. Controls remain scrollable in short scenes. Existing measured padding, map-readiness gating, animated credit occupation and settled route-fit geometry are preserved.

Home controls, map lifecycle/cost/geometry, sheet and app-shell suites pass (68 tests). Android checks still needed: compact/large text and Korean/Japanese layouts; Settings, Search, AR, Destinations and Recenter access; expanded/collapsed sheets, route visibility and Google logo/legal credits.

## UAT refinement — activation radius interaction (2026-10-20)

Confirmed installed HeroUI Native 1.0.10 supports `step`, `onChange` and `onChangeEnd`, preserves unsnapped controlled numeric values, and fires completion for both drags and track taps. Previously every 1 m update changed the Settings draft and rerendered its parent. The slider now uses 10 m detents and locally updates its displayed value/input, committing to the parent only at interaction end. A regression drives the real installed Slider gestures: three drag updates produce zero parent renders, and release produces one. Presets and numeric edits still update the unsaved draft immediately; exact integers such as 123/127 remain valid. Accessibility steps move to the next/previous 10 m detent. A focus-keyed control discards unfinished local gestures when leaving Settings. Save/persistence and focus restoration remain explicit.

Targeted radius and real Settings screen/provider suites pass (41 tests), including taps, endpoints, presets, invalid input/recovery, precise entry, delayed/failed Save, saved-state restoration and abandoning a drag on blur. Android smoothness, track tapping inside the ScrollView, numeric keyboard, TalkBack increments and persistence after app restart still require device testing.

## UAT refinement — Reanimated render warning (2026-10-20)

The installed Gorhom 5.2.14 `useReactiveSharedValue` writes `.value` during render when its primitive input changes. With `animateOnMount={false}`, AR's controlled index is that input, so expanding to index 1 reproduced three direct render-path writes across expand/collapse/resize. Enabling the SDK's default layout-aware mount behavior keeps its initial seed at -1 and applies controlled index updates through native layout/effects. No logger suppression or dependency patch is used. The AR dock can now animate into view on entry; controlled expansion and logical preference across one-detent viewports are retained.

The native test driver imports the installed JS hook and records direct `.value` assignments. The regression fails before the change and records zero such writes afterward; delayed-readiness, viewport and expansion tests pass. AR dock/discovery and Home map/sheet targeted suites pass (97 tests). This does not exercise Reanimated's real UI runtime; confirm the warning is absent during AR entry, POI selection, expand/collapse and rotation on Android, including cold entry with a cached selection.

### Final refinement batch validation

- `npm run check`: passed strict TypeScript, ESLint with zero warnings, and **540 tests in 51 files**.
- `npm run export:android`: passed Metro compilation and Android Hermes bundle export (2,634 modules). This is not an APK build or device validation.
- `git diff --check`: passed. Independent code review found no confirmed runtime regression; the installed Gorhom version reference was corrected to 5.2.14.
- No dependencies, native configuration, Edge Functions or provider request authority changed. Original untracked kickoff artifacts were left untouched.
- Still required on a real Android device: Home controls and Google credits with both dock detents, long translations and large text; radius drag/tap smoothness, keyboard and TalkBack, Save/restart restoration; clean camera/GPS fallback UI, AR cold entry with cached selection and delayed native layout, expansion/rotation, and absence of Reanimated render warnings. No physical-device, GPS/compass accuracy or live provider-integration claim is made for this batch.

## Screenshot-driven Home polish (2026-10-20)

The supplied Android screenshot showed three stacked bands above the map and a nearly half-screen collapsed sheet with unused white space. The collapsed height was 65% of its maximum, regardless of content. Home now integrates the existing compass mark into a white Search Nearby pill, removes the standalone navigator header/top Settings action, and keeps AR/catalog shortcuts in a smaller horizontally scrollable row. Profile remains the settings entry. Explore owns top/left/right safe area; the tab navigator continues to reserve the bottom inset once.

The nearby dock now peeks at 156 dp (264 dp for a selected place), scaled by system font size and capped by available geometry. For a 540 dp sheet cap, the previous nearby peek was 351 dp: **195 dp less sheet occupation** at normal text size, plus removal of the 56 dp standalone header. These are code-derived sizes, not device measurements. The visible map gains depend on viewport, text scale and sheet state. Request-limit helper text is revealed on expansion; localized loading/error/GPS recovery, provider attributions and walking warnings remain available. Expansion uses a small accessible chevron, Close is quieter, and Details/Walk share a wrapping action row.

A 48 dp Recenter button sits at the map's lower right, 16 dp above the dock. It consumes the same native shared position as the sheet, avoiding frame-by-frame React updates. Expanded geometry reserves a 64 dp map strip; attribution padding continues to follow sheet movement while route fitting waits for settled geometry. Tests reproduce the original oversized peek and header, and cover source wiring, UI-thread position updates, route/cost invariants, large text, short viewports and localized expansion.

Follow-up validation: `npm run check` passed strict TypeScript, ESLint with zero warnings and **544 tests in 51 files**; `npm run export:android` passed Metro/Hermes export (2,634 modules); `git diff --check` passed. Independent review found no confirmed regressions. No dependencies, provider contracts or native configuration changed. A physical Android preview was unavailable (no attached-device tooling), so visual polish, shadows, touch/drag feel, Recenter placement through rotation/expansion, Google legal controls and large-text translations still need an on-device pass. This is not an APK build or a claim of live Maps/GPS validation.

## Cohesive Maps / Directions / AR refinement — shared map foundation

Home and Walking Directions now resolve one reusable Google map style from `global.css`: light neutral land, subtle parks, restrained blue water and distinguishable roads. Street/place labels and required Google credits remain enabled. Home renders behind the status bar and offsets only its floating controls. A focus-owned expo-status-bar entry releases on blur; a dark-icon root default covers the light non-map theme. SDK 57 uses Android edge-to-edge by default; no deprecated status-bar color/translucency flags or native changes were added.

Focused Home, preview and status-bar suites pass (91 tests), along with TypeScript and scoped ESLint. Preview edge-to-edge and its moving dock are completed in the subsequent change. Android visual colors, status contrast and cutout/gesture-navigation geometry remain unverified on a device.

### One-action walking directions

Removed Home's separate Routes observer/request, polyline/summary flow and obsolete route-generation labels. Home, Details and AR now use the existing dedicated preview intent. New explicit intents can reuse a successful matching provider/destination snapshot within the existing transient lifetime; pending, failed, expired and different-place sessions cannot provide that result. Preview freshness, single-use authority, submitted endpoints, error recovery and auth clearing remain intact. Obsolete Home route-fit tests were retired with that presentation; retained map-credit/selection/lifecycle tests now assert zero Home Routes calls, while route fitting and request regressions exercise the dedicated preview. Focused map, preview, handoff and lifecycle suites pass (120 tests). Physical routing remains unverified.

### Directions map and expandable dock

Replaced the conventional inset header/fixed information panel with a floating safe-area header over an edge-to-edge map and a Gorhom dock. The font-scaled collapsed summary includes destination, duration and distance; expanded scrollable content includes submitted-origin context, full destination fields, actual warnings and Details/Map actions. Current sheet occupation updates legal-credit padding while settled geometry triggers fitting. Fit/Recenter follow the native shared position; the map and polyline are retained during drags, detent changes, GPS updates and resizing. Controlled index uses the layout-aware mount path, retaining logical expansion across a one-detent viewport. Over-drag is disabled to protect floating controls. Focused directions/AR/navigation tests pass (160 tests), including delayed GPS ownership, snapshot reuse, drag-vs-settle fitting, short viewports, large fonts and zero render-time SDK index writes. Android gesture behavior remains unverified.

### AR presentation and final review fixes

The AR header now uses one compact high-contrast control row, camera labels use white text on dark/green surfaces, and the font-scaled dock peek is 144 dp instead of 176 dp. Automatic nearest selection stays compact; manual selection and incoming handoffs still expand. Fallback list, actual provider metadata, explicit Scan/Details/Directions authority and sensor lifecycle remain intact. AR owns light status icons only while focused.

Review reproduced two issues before fixes: completed route snapshots could be reused across provider-request languages, and requesting sheet expansion could overwrite the animated position/report settlement before native motion completed. Successful sessions now record actual acquisition language (including delayed GPS); only a new explicit action can obtain another locale's route. Layout synthesis is limited to initial/changed geometry in Directions and AR; native position and settle callbacks own index transitions. Focused preview/AR regressions pass (100 tests), including the two failing-before-fix paths. Home's separate settled-index path was inspected and does not have the request-time transition issue.

### Whole-batch validation

- `npm run check`: passed strict TypeScript, ESLint with zero warnings and **553 tests in 52 files** on the final code tree.
- `npm run check:android`: passed Android-only SDK 57 configuration, Maps injection, permissions and EAS APK profile checks.
- `npm run export:android`: passed Metro/Hermes export (**2,639 modules**); this is not an APK build.
- `git diff --check`: passed. Independent review's cache-language and premature-settlement findings were reproduced, fixed and rechecked; no confirmed findings remain.
- No dependencies, native configuration, provider contracts, Edge Functions or persisted provider data changed. Other worktrees and original untracked kickoff artifacts were preserved.
- Still unverified on a real Android device: status-bar/map edge-to-edge contrast, cutouts and gesture navigation; map colors and Google logo/legal visibility at both dock detents and while dragging; route framing, Fit/Recenter and Back/Details navigation; small screens, large fonts and English/Korean/Japanese wrapping; AR outdoor label readability, camera/list selection and native sheet smoothness; GPS/heading/camera permission lifecycle and absence of render warnings; live Places/Routes request counts. No APK was installed and no physical sensors or live providers were field-tested in this session. Existing Settings slider drag/tap, TalkBack and Save/restart manual checks also remain pending.

## Android map startup crash follow-up (2026-10-20)

The reported Android Fabric stack fails in `MapViewManager.optionsForInitialProps` when it reads `userInterfaceStyle` as a String but receives a `ReadableNativeArray`. The refinement had introduced the explicit `light` override on both interactive maps. Removed that non-default override from Home and Directions, retaining the shared custom style and the SDK's native default. The installed MapView JS fallback is `system`, matching its generated C++ default; the generated diff emits this enum only when it differs from that default, so this workaround avoids the changed initial-prop path without a native patch, dependency change or rebuild requirement. Physical testing subsequently showed the system default can produce a dark map; the earlier claim of a native light default was incorrect.

Both real screen regression suites failed before removal because they still passed the unsafe override, then passed afterward (88 tests). They verify the custom style, route and map geometry remain intact. These tests mock MapView: they guard the app's prop contract but cannot reproduce the APK's native array conversion or prove crash-free Android startup. The exact array-producing conversion in the reported APK has not been reproduced locally. Cold Explore entry and opening Directions still require confirmation on that Android build, including a device in dark mode. Google SDK default reference: https://developers.google.com/maps/documentation/android-sdk/configure-map.

Follow-up checks: `npm run check` passed TypeScript, ESLint with zero warnings and **553 tests in 52 files**; `npm run check:android` passed; `npm run export:android` passed Metro/Hermes compilation (2,639 modules); `git diff --check` passed. No APK/device verification was performed for this workaround.

## Fixed-scene refinement — AR camera

Moved camera ownership out of the discovery overlay into a separately measured, full-screen scene. Safe areas now apply only to overlays; the camera mounts only with positive explicit dimensions and preserves those bounds through blur/refocus and transient zero layouts. Regression coverage exercises expanded navigation return, independent overlay measurements, attribution appearance, background return and real scene resizing while preserving request counts and permission behavior. The earlier screen tests did not assert native camera dimensions. The Android-native cause of the reported squashing has not been reproduced locally; these tests guard the new sizing contract rather than prove physical preview rendering.

## Fixed-scene refinement — maps

Home and Directions now measure their full scene independently from the shorter native MapView. Each scene shares one collapsed peek calculation with its dock, and native map height is scene height minus that peek. Expanded occupation changes only overlay placement and overlap-based Google attribution padding, avoiding double reservation of the peek. Directions no longer fits on sheet settlement or refocus; automatic fitting is keyed to route identity and actual native layout, while explicit Fit retains settled visible-area geometry. Readiness, cached route snapshots, selection and paid-request authority remain unchanged.

Regressions failed before the change for the missing fixed-frame contract and unwanted settlement-triggered route fitting. Focused map, dock and preview suites pass (104 tests), including both detents, native map identity, measurement-loop prevention, focus return, explicit Fit, large fonts, short screens and attribution padding. A short-screen regression also reproduced top padding beyond the new map frame; padding is now bounded. The accepted JavaScript-only limit is that SDK attribution padding can still shift the map's visual center slightly. No native patch, dependency or configuration change is included.

### Fixed-scene batch verification

- `npm run check`: passed TypeScript, ESLint with zero warnings and **559 tests in 52 files**.
- `npm run check:android`: passed; `npm run export:android`: passed Metro/Hermes export (**2,640 modules**).
- Targeted AR/navigation coverage passed (62 tests); map/dock/preview coverage passed (104 tests); the real installed Router startup suite passed (6 tests) after supplying scene layout events, retaining delayed navigation readiness and GPS/compass cleanup assertions.
- `git diff --check` passed. Fresh-context whole-change review found no confirmed important regressions.
- Still required on Android: expand AR, navigate to Home/Details/Directions and return repeatedly; compare camera proportions before/after, background/resume and permission recovery; inspect both maps through drag/expand/collapse, initial and manual Fit/Recenter, attribution, small screens and large fonts. Camera preview proportions, native map pixels/zoom and gesture smoothness are not verified by renderer tests or export. No APK was built/installed; the accepted attribution-padding center-shift limit remains.

### Android native preview distortion — 2026-10-20

USB reproduction on Samsung Galaxy A53 (SM-A536E), Android 16/API 36, 1080×2400, density override 420 dpi and font scale 1.1, using the development client with Metro from `refine/uat-readiness`:

- AR → Place Details → Android Back with the nearby sheet expanded reproduced distortion. The outer ExpoCameraView and CameraX PreviewView remained 1080×2400. SurfaceFlinger showed the actual camera SurfaceView content reduced to 1080×1080 with unequal scales (1.3333 and 0.7500), compared with uniform 1.6667 scaling before navigation. Restarting the camera after navigation restored uniform scaling. Full-frame mocked component tests did not catch this native failure.
- `expo-camera` 57.0.6 now initializes PreviewView with CameraX `ImplementationMode.COMPATIBLE` (TextureView), which supports composition through animated navigation. Existing focus/foreground unmounting and full-scene bounds remain intact. Expo autolinking explicitly builds this module from source instead of its bundled Maven artifact.
- Dependency changes are stored in `patches/` and applied by a dependency-free Node postinstall runner. Versions and every replacement are validated before any writes; repeated installation is supported and mismatched source/version fails closed.
- The installed-source regressions failed before the patch, then passed. Camera, patch-installation and source-contract suites passed (14 tests). Typecheck/lint passed. Native compilation and post-fix device verification are pending the rebuilt development APK; these source checks do not establish rendering correctness.

### Android map padding camera movement — 2026-10-20

The same USB session confirmed Home's MapView and inner renderer remained 1080×1743 in both sheet states (scene height 2193, collapsed peek 450 physical pixels). Landmarks retained their size but shifted upward when expanding. `react-native-maps` 1.27.2's `applyBaseMapPadding` restored the old camera target after changing the padded region, causing the movement. The earlier description of a merely slight center shift understated the visible failure.

The version-checked Maps patch now updates base padding directly through `GoogleMap.setPadding` without `moveCamera`, including deferred application. It retains base-padding bookkeeping and defers safely when GoogleMap/layout is unavailable. Explicit camera commands and coordinate fits remain unchanged. Both Home and Walking Directions use this shared native path; attribution follows the moving sheet while the native map frame stays tied to the collapsed baseline. Source-contract regressions failed before the fix for immediate/deferred movement and missing readiness guards. Post-fix physical rendering and attribution checks require the rebuilt APK.

Whole native-fix validation: `npm run check` passed typecheck, lint and 568 tests across 55 files. Focused Maps/source/patch-install suites passed (98 tests). `npm run check:native-patches`, `npx expo install --check`, `npx expo-doctor` (21/21), `npm run check:android` and `npm run export:android` all passed. Expo resolver output includes `configuration.buildFromSource: ["expo-camera"]`. These checks precede the native APK build and do not claim post-fix physical-device success.

Delivery evidence: camera commit `3e01949`, Maps commit `ccda6c5`, pushed to `refine/uat-readiness`. Independent native-patch review found no confirmed issues. GitHub run https://github.com/mjfelecio/ARgala/actions/runs/39447042665 passed clean installation, whole-app checks, Edge checks/lint, Expo dependency/Doctor checks, Android config/export and PostgreSQL limiter tests.

Development build https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/a344e965-f8b3-447f-9261-1a74941e7001 was submitted from `ccda6c5` with the existing remote signing credentials and development environment. EAS remained `IN_QUEUE` without compilation logs or a wait estimate for over 15 minutes. No replacement APK was available for installation at this checkpoint. The currently installed APK was backed up outside the repository; app data was not cleared. Native compilation and post-fix device acceptance remain pending, specifically: verify remote installation applies both patches and compiles expo-camera from source; install the rebuilt APK in place; repeat AR → Details → Back using both Back actions and sheet states; inspect TextureView proportions/performance, tab/background cleanup, stationary map landmarks, Google credits, and route Fit/Recenter/cache restoration. Unit/source tests and the earlier native failure capture do not establish post-fix physical rendering success.

### Installed APK and camera transition follow-up — 2026-10-21

The development build above finished and was installed in place on the Galaxy A53 at 08:39 local time. The installed APK contains the patched CameraX TextureView and Maps padding implementation. TextureView alone did **not** resolve AR → Details → Back: both outer views remained 1080×2400, but the inner 1440×1080 texture returned with scale 1/1 and zero translation. Invoking CameraX's preview redraw as a temporary debugger experiment restored the normal crop (scale 1.25/2.2222223, translation X −360). That experiment was diagnostic only and is not part of the fix or acceptance runs.

AR now waits for the parent native stack's opening `transitionEnd` before restarting its camera. Focus returns earlier, while the native scene is still appearing. Full positive scene bounds, blur/background unmounting, permission checks and sensor ownership are preserved. On the same installed APK with the current Metro bundle, both Android Back and the Details screen's Back restored the normal texture crop with the nearby sheet expanded. Tab return, background/resume and one immediate Back → Home → app-resume sequence also retained full bounds and the normal crop. These observations cover this phone and the attempted timing; they do not prove every canceled or interrupted native transition. Location freshness correctly showed fallback guidance during the debugger session; this was not an outdoor GPS/heading accuracy test.

The SDK 57 Router warning came from initial URL resolution calling `onUnhandledLinking` from work started during render. A version-checked JavaScript dependency patch moves notification to the committed effect and retires pending callbacks on cleanup, while retaining initial-state parsing and live-link handling. Thirteen tests exercise the real installed hook, including abandoned Suspense renders, synchronous/asynchronous URLs, StrictMode, remount and live links; six failed against the pristine SDK. One Metro reload and one process cold launch on the phone emitted zero matching pre-mount state-update or render-time shared-value warnings in their observation windows. No warning suppression was added.

Verification: `npm run check` passed TypeScript, zero-warning ESLint and **584 tests in 56 files**. Focused AR/discovery/installed-Router startup coverage passed 57 tests; independent review passed 120 targeted Router, AR and map/directions tests with no confirmed findings. `npm run check:native-patches`, `npm run check:android` and `npm run export:android` passed. The camera and Router follow-up changes are JavaScript; they do not require another APK after the installed native build. Still required for UAT: other Android devices/sizes, prolonged navigation and canceled transitions, outdoor sensor accuracy, permission revocation, route-provider acceptance, language/font scaling, and sustained camera performance/heat.

### Rounded map-dock corner coverage — 2026-10-21

Home and Directions share a 24 dp (about 1.5 rem) extension beneath the collapsed dock, replacing the initial 5 dp experiment after device feedback. Native attribution padding and explicit route-fit geometry reserve the same overlap; expansion still cannot resize the map or automatically refit a route. On the Galaxy A53, Home's native map measured 1080×1806 in both collapsed and expanded states. Screenshots showed the rounded corners backed by map content, visible Google credits following the dock and stationary map landmarks. The corresponding frame/padding regressions failed against 5 dp (13 failures), then all 91 map/route tests passed at 24 dp. The whole check again passed TypeScript, lint and 584 tests. Directions uses the same tested geometry; a live Directions corner/route-fit pass remains part of device UAT.


## Application-wide UI audit — native light map (2026-10-21)

The Galaxy A53 audit reproduced a dark Google renderer behind dark status icons on both Explore and Directions with Android in dark mode. A temporary React Native app-level Appearance override did not change Google Maps; that experiment and its bootstrap test were removed. Maps 1.27.2 explicitly selects `FOLLOW_SYSTEM` for the default system style. Its existing version-checked dependency patch now selects `MapColorScheme.LIGHT` for that default, matching the approved light-only application. JavaScript keeps `userInterfaceStyle` unset because the explicit light enum previously crashed Fabric initial-prop conversion.

The new installed-source contract failed against the original branch, then passed after applying the patch. Native patch/install/destination regressions passed (35 tests); Expo install compatibility, Doctor (21/21), Android config and Android export passed. Whole-app validation on the current remediation tree passed TypeScript, zero-warning lint and 601 tests in 57 files. These source/export checks do not prove the new native map color. The rebuilt APK/device results are recorded below.


### Shared recovery presentation

Shared bootstrap/location/camera notices and actions now use existing HeroUI/UniWind tokens rather than the old blue native Button/default-font styling. Polite announcements, callbacks, disabled state, translated children and scroll layout remain intact. The real LocationStatus/error mapping tests cover known timeout, unknown sanitized fallback, explicit Retry and recovery. Focused shared/location suites passed 43 tests; the whole remediation check passed 601 tests with typecheck/lint. On the Galaxy A53 at 1.6 text scale, disabled device location displayed the mint guidance and green Retry in the retained map dock. Location services and font scale were restored afterward. The final sweep rendered revoked-camera guidance, opened native permission UI through explicit Allow camera, and restored preview. Repeated native denial/settings revocation remain manual UAT.


### AR heading readability

The camera header preserves full title and compass/approximate-bearing guidance, uses a shorter translated visible Scan label, and moves guidance above Map/Scan when text scale/available width needs it. Accessibility retains the existing full Scan / Refresh label and busy/disabled semantics. Camera geometry, heading validation, projection and request handlers are unchanged. Three EN/KO/JA enlarged-guidance regressions failed with the old one-line clamp, then the shell/AR suites passed (67 tests). The Galaxy A53 showed complete English compass-unavailable and approximate-bearing text at 1.1 and 1.6 scale, with accessible Map/Scan controls; Back returned to Explore. The 1.6 tab-label spacing concern did not reproduce on the settled screen. Korean/Japanese headers also rendered fully at 1.1 and 1.6; English was checked at 320 dp width / 1.6. Original English/font/viewport restored.


### UI audit rebuilt APK acceptance — 2026-10-21

EAS development build [aa63d13d-0095-4ade-9c67-76169b1c0501](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/aa63d13d-0095-4ade-9c67-76169b1c0501) finished from `276aad4`; APK SHA-256 `220aba05cd8c5c873c8fa731caa4f7c38ea89509d4d71d70c46b692667503346`. Non-streaming `adb install -r` succeeded in place on the same Galaxy A53 (package update 11:20:12), preserving the existing session/preferences. Under dark Android, Explore and Walking Directions now show the light Google renderer and readable dark status icons. Explore remained light under light Android; original dark mode restored. Explicit Search returned 20 places; AR reused results, selected/expanded a place, opened Details and restored camera preview on Back. A live Directions preview completed with distance/duration; Sheet drag and return were exercised; explicit Fit framing remains manual UAT. This does not establish outdoor accuracy, prolonged performance or every native transform/timing case.

A read-only inspector observer deduplicated Network events by request ID: one explicit Search produced one unique nearby POST; subsequent Profile/refocus, background/foreground and AR entry added zero Places/details/routes requests in that window. No bodies, headers, tokens or coordinates were logged. This observes client request authority, not server billing. Radius input 9 m showed validation and 500 m preset cleared it; slider drag changed 500 to 850 m and was restored to 500 m. Open device settings reached Android InstalledAppDetails and Back restored Profile; EN/KO/JA saves worked and original English/500 m restored. Font scale 1.1, full 1080×2400, original 420 dpi override, enabled location services and camera/location grants retained/restored. TalkBack, fresh-account flows, repeated denial, approved-content paths and outdoor field scenarios remain explicit UAT gates in [the audit](audits/argala-ui-ux-audit.md).

Final implementation validation: `npm run check` (typecheck, lint, 601 tests / 57 files), `npm run check:native-patches`, `npx expo install --check`, `npx expo-doctor` (21/21), `npm run check:android`, final `npm run export:android`, and `git diff --check` passed. Independent review found no confirmed important/critical issues and separately passed 51 targeted tests. No Edge code changed. See the audit for before/after crops, severity, boundaries and manual acceptance steps.


### Requested compact header and Home controls — 2026-10-21

AR now displays only the rounded degree value (for example, 132°) in EN/KO/JA. Missing heading displays a single dash with the existing translated Compass unavailable accessibility label; detailed sensor guidance remains in its existing fallback content. The Home Featured Destinations shortcut adds an existing Ionicons landmark/library outline, and Search Nearby reduces its minimum height from 56 to 48 dp with tighter vertical padding. Request handlers, disabled/busy states and sensor ownership are unchanged.

Updated real-locale regressions failed in all three languages before the heading change, then 59 targeted shell/AR/Home tests passed. `npm run check` passed TypeScript, zero-warning lint and all 601 tests / 57 files; `git diff --check` passed. ADB briefly disconnected during reload; after reconnecting/restoring port forwarding and reloading the current bundle, the Galaxy A53 rendered 132° without a qualifier, the landmark icon and a measured 126 px / 48 dp search surface at its existing 420 dpi configuration. No new native build was required.

### UI hierarchy refinement — 2026-10-21

Built on fetched `origin/main` (`701a225`): compact AR/Directions headers, structured sheets, opaque map controls, white Details/Settings surfaces and supported native marker callout content. The baseline Load Details action successfully returned the same display contract already supplied by Nearby; complete matching-language discovery data now suppresses redundant requests across Home/AR/Details and destination-nearby handoffs. Explicit missing/expired-details recovery retains loading, success and sanitized error feedback. No backend masks, native dependencies, sensor rules or preference persistence changed.

`npm run check` passed TypeScript, zero-warning lint and **611 tests / 57 files**. Android config, native patch verification, final Android export, Edge typecheck/lint and diff whitespace checks passed. Independent review's destination-handoff omission was fixed and covered; follow-up reported no further findings. Full investigation, screenshot comparisons, regression details and device boundaries are in [the refinement report](audits/2026-10-21-ui-hierarchy-refinement.md). Genuine photo integration is deferred to [ticket #19](https://github.com/mjfelecio/ARgala/issues/19).

Before the user requested continuing without ADB, the Galaxy A53 rendered the new AR hierarchy/camera, complete real Details without a redundant load action, a live walking route with expanded sections and explicit Fit, the native custom callout and the final outlined 500 m Settings field. Radius draft was restored without saving. USB resets interrupted parts of the session and a later reconnect attempt; no device request-count guarantee, exhaustive sensor/permission acceptance, enlarged-text/locales sweep or new refinement APK acceptance is claimed. A separate clean-`origin/main` presentation preview finished successfully; see the report for its APK/build links. That preview has not been installed or tested here.

Final follow-up: the connection recovered long enough to reopen the final bundle, Search 20 real results and render AR results/nearest summary. The user confirmed the dark camera was facing a surface, then reported the phone had shut down on low battery and requested finishing without ADB. Additional navigation/settings checks were not completed. [PR #20](https://github.com/mjfelecio/ARgala/pull/20) is open, unmerged; [clean CI run 39557606570](https://github.com/mjfelecio/ARgala/actions/runs/39557606570) passed installation, whole-app/Edge checks, Expo compatibility/Doctor, Android config/export and PostgreSQL limiter tests against `e7df32d`. The follow-up documentation commit changes no runtime code.

### PR #20 review follow-up — bounded Details reuse

Confirmed the Codex P2 finding: observed Nearby queries survive garbage collection and were accepted as complete regardless of response age. Reuse now checks the original `dataUpdatedAt` against `AR.nearbyReuseMs` for both Nearby and Details. Seeding Details and navigation handoffs preserve the source timestamp; stale destination-nearby results remain summaries without acquiring complete-details status. A newer genuine response can replace an older handoff. AR's explicit recovery guard uses the same age rule so an expired cache entry cannot block the visible action.

Four screen regressions failed before the age fix; an additional handoff regression caught timestamp renewal during navigation. Final `npm run check` passed strict TypeScript, zero-warning ESLint and **616 tests / 57 files**; focused Places/AR/destination/Home coverage passed 142 tests before the final timestamp propagation changes, which the full suite also covers. Tests use real query observers and application cache defaults, covering observed expiry, the seeding boundary, focus/foreground, invalidation/remount and explicit recovery without automatic provider calls. `git diff --check` passed. No backend/native configuration or UI layout changed, and no additional ADB verification was attempted.

### CI compatibility follow-up — Expo SDK 57 patch releases

[Run 39792317593](https://github.com/mjfelecio/ARgala/actions/runs/39792317593) passed all 616 tests, typecheck/lint and Edge checks, then failed `expo install --check`: the current SDK compatibility metadata required Expo 57.0.31, Location 57.0.22 and Router 57.0.29. The same failure reproduced locally. These three dependencies and their lockfile are updated within SDK 57; compatibility validation remains enabled.

Router 57.0.29's pristine `build/fork/useLinking.native.js` is byte-for-byte identical to the pristine 57.0.28 version reconstructed from the installed patch. The patch is retargeted to the exact new version with unchanged transformations; version/source checks remain fail-closed. Location's patch release fixes an Android task-consumer permission-revocation crash. No app sensor rules, UI handlers or backend behavior changed. These dependency changes require a rebuilt APK for native UAT; the earlier presentation fallback APK remains the original `701a225` build.

Clean `npm ci --no-audit --no-fund` passed and applied all four patched dependency files. `npm run check` passed TypeScript, zero-warning lint and **616 tests / 57 files**, including installed Router lifecycle regressions. `CI=1 npx expo install --check`, `npx --yes expo-doctor` (21/21), `npm run check:android`, `npm run check:native-patches`, `npm run export:android`, `npm run check:edge`, `npm run lint:edge` and `git diff --check` all passed. No compatibility checks were skipped or relaxed. No APK build or additional physical-device verification was performed for this dependency update.

### Performance and sensor refinement — 2026-10-22

The dedicated `perf/sensor-responsiveness` branch starts at merged PR #20 (`e04d8eb`). Temporary ADB/React diagnostics on the Galaxy A53 found 60/63/66 AR discovery-subtree commits in three approximately ten-second development windows, taking 3.0–3.7 seconds of React rendering. Sensor events repeatedly restarted freshness timers and reached the camera parent; compass-only changes repeated geographic work. The device reported heading quality 3 with median consecutive changes about 2.32°, while GPS accuracy varied from 3–82 m. Battery saver, low charge and elevated temperature prevent representative release-performance comparisons.

Sensor state now belongs below the camera boundary, geographic ranking/list inputs follow raw GPS rather than heading, and freshness clocks run independently of sample events. JS receipt time travels with each sensor update without replacing raw sample timestamps or continuous watcher health. AR labels use an 80 ms Reanimated horizontal translation, honor reduced motion, snap reflow and clear immediately when directional validation fails. No GPS filter, relaxed quality threshold, new dependency, background tracking or provider cache/request-policy change was introduced.

Regressions reproduced 10 camera renders → 0 for ten heading samples, 10 AR interval restarts → 0, 20 distance calculations → 0 for ten headings/two POIs, and Directions interval growth 2 → 6 becoming stable for four GPS samples. Tests cover wraparound/noise, FOV exit/reacquisition, lane change, raw proximity crossings, degraded accuracy, stale/future timestamps and continuous heading traffic over expired GPS. Existing permission, focus/foreground, query cost and error/locale suites remain intact. Final `npm run check` passed TypeScript, zero-warning lint and **626 tests / 57 files**. `npm run check:android`, `npm run check:native-patches`, Expo install compatibility, Doctor (21/21), Android export and whitespace verification passed. Independent review found no important correctness issue. No Edge code changed.

At the owner's request, EAS development build [017af1ca-b867-42b8-8258-f3d83caaa45f](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/017af1ca-b867-42b8-8258-f3d83caaa45f) rebuilt merged `e04d8eb`, including Location 57.0.22. APK SHA-256 `b8b369aa1e0dba8f857b87ee72f3cdec4cc41b04f949fd0a75f50f2ebbae9341`; `adb install --no-streaming -r` returned **Success**, and Android reports last update `2026-10-22 23:39:00`. This native baseline APK does not embed subsequent performance-branch changes; the development client loads them through Metro. Session/preferences were preserved through an in-place update.

Representative before/after device smoothness, transformed label hit regions, optimized/release build measurements, outdoor GPS/heading accuracy, controlled rotations/walking, permission revocation and extended thermal/memory soak remain acceptance work. Full findings, conditions, request boundaries and follow-up scenarios are in [the performance audit](audits/2026-10-22-performance-sensors.md).

Performance follow-up: [draft PR #21](https://github.com/mjfelecio/ARgala/pull/21) is open, unmerged; [CI validation run 39807910976](https://github.com/mjfelecio/ARgala/actions/runs/39807910976) passed. The installed baseline APK checksum was verified against Android's installed `base.apk`, and the app opened with retained preferences/session and light Google Map. The optimized performance-branch [preview build e3adbf34](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/e3adbf34-2566-4a7d-8c63-4c4849ee06c4) has been submitted from `d3b00f0`; its acceptance remains pending. The phone was left with ARgala stopped and its screen off to charge from 2%. No representative FPS, memory or battery improvement is claimed.

### Foreground walking navigation — 2026-10-24

Implemented independently from merged optimization main `101e450`, without depending on the AR-card branch. Explicit Start Navigation reuses the existing completed route; foreground GPS locally advances a monotonic progress high-water mark and Turf slices the remaining polyline. Stop returns to the original preview. The existing location watcher/expiry clock, captured origin/destination, native Google user layer, map styling, Fit/Recenter, route warnings and transient query rules remain. Remaining display geometry is separate from original Fit geometry, so GPS progress does not fit/recenter the map. No recurring Routes/Places request, extra sensor subscription, snapped user marker, background navigation or persisted position history was added.

HOP-Driver reference paths and deviations are documented in [the design](superpowers/specs/2026-10-24-walking-navigation-design.md). Its immutable route/local slicing, coordinate conversion and repeated off-route observations were adapted; poor-accuracy force-snapping, vehicle camera/thresholds, automatic rerouting and snapped-endpoint-only arrival were excluded. Modular Turf **7.4.0** (`helpers`, `length`, `nearest-point-on-line`, `line-slice-along`) was installed with Expo; installed declarations and deterministic meter tests verify the newer `totalDistance`/`pointDistance` properties. No native dependency/configuration change was required.

Initial conservative thresholds: native sample age <=10 seconds; accuracy <=25 m; healthy continuous watcher sample matching the position timestamp; two time-separated acquisition samples; 3 m/s walking displacement/arc bounds with accuracy allowance and a 75 m maximum arc step; a second compatible fix for suspicious forward jumps; progress deadband max(6 m, reported accuracy); route corridor max(20 m, 1.5×accuracy); three distinct off-route readings; arrival requires two acquired accurate (<=10 m) raw readings within 15 m of both the captured destination and final route portion. Ambiguous distant overlapping portions pause progress. A large untracked gap may require Stop/Start using the same route; translated guidance explains recovery. Thresholds require real walking calibration.

Meaningful regressions first exposed an accepted 60 m route leap across a 20 m physical detour, an irreversible isolated 40 m jump at 25 m accuracy, and identical polyline array recreation after backward noise. Final traces reject the detour, keep progress at zero for the isolated moderate-accuracy spike, require corroboration before accepting sustained movement, and retain the exact native coordinates array when only bookkeeping changes. All thirteen requested trace categories are covered across the pure helper, hook, actual screen and installed-SDK focus lifecycle tests: stationary drift, walking, backward noise/walking, turns, intersections/overlaps, jumps, degraded quality, off-route/return, arrival, interruption and Stop/full restore. Query lifecycle tests use actual application defaults and prove zero additional provider requests for Start/progress/Stop/resume/language/invalidation/reconnect.

Focused directions verification passed **119 tests / 6 files**; independent final review passed **100 tests / 4 suites** and found no remaining confirmed issue after the spike fix. Full `npm run check` passed TypeScript, zero-warning lint and **673 tests / 61 files**. Expo compatibility, Doctor (21/21), Android configuration, native patch verification and Android export passed. Edge logic was unchanged. These are software/export checks, not an installed navigation APK or outdoor route test.

Device limitation: same Galaxy A53 / Android 16, existing Location 57.0.22 development client. The last attempt found secure keyguard at 4% battery; the app was force-stopped and display switched off. The device subsequently disappeared from `adb devices` before navigation UI verification. No preview APK was built. Real Start/Stop/map/sheet appearance, outdoor route trimming, signal transitions, turns/intersections/parallel paths, arrival, background recovery, prolonged resource use and threshold calibration remain physical acceptance gates. PR remains draft until device acceptance; no smoothness/accuracy/battery claim follows from mocks.


### Performance follow-up: label placement candidate — 2026-10-24

The standalone optimized preview `e3adbf34` was restored after temporary production-mode JavaScript testing. The owner reported excellent overall responsiveness but rejected both 80 ms label interpolation and the first 32 dp snapping candidate for visible jitter. Neither counts as accepted sensor presentation. The current uncommitted three-position experiment preserves raw geographic and request authority. A temporary development-client attempt bundled the candidate but a secure Android keyguard prevented visible interaction. The standalone APK was then restored successfully and checksum-verified; the temporary request diagnostic, Metro process and display-setting change were removed. See the [performance audit](audits/2026-10-22-performance-sensors.md#three-position-experiment--2026-10-24) for the reconstructed trace, verification results, startup reference and outstanding device/field gates. No new optimized APK is available for this experiment yet, and physical verification still requires the owner to unlock the phone.

The owner subsequently unlocked the device and clarified that the floating labels were fine; the changing **degree number at the top** was the actual complaint. The earlier interpretation of the feedback as label-smoothing rejection is superseded by that clarification. The current header uses display-only 10° circular stops with an 8° hold threshold; raw heading continues to drive projection and quality/freshness gates. EN/KO/JA real-header regressions failed before the change, then `npm run check` passed TypeScript, lint and **639 tests / 59 files**; Android export passed. A ten-second production-mode JS clip on the Galaxy A53 showed a steady `150°` readout; rotation feel and a new standalone APK remain pending. The stable-lane experiment was set aside to isolate this change. Temporary request logging was removed before final checks. ADB also observed camera release on Map/background and one current target GPS listener in foreground versus zero in background. See the audit for request timings, limits and test-harness recovery. The phone was returned to Map, with its original stay-awake setting, to charge from 6%; the development client and Metro remain available for readout feedback during this test session.

Runtime changes are committed as `a7ceedd` / `3b8b042` and pushed to PR #21. [Standalone preview 9b37d5eb](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/9b37d5eb-1b7b-4fe1-be2c-de09ae16420d), submitted from clean `f2d0771`, was canceled at the owner's request; EAS confirms `CANCELED`, with no artifact or new installation. Every future preview APK build requires the owner's explicit approval, recorded in `AGENTS.md`. A fresh pre-commit full check passed 639 tests plus lint/typecheck; Android configuration and native patches passed. Both source and documentation CI passed. The owner has authorized merging PR #21 after final testing and before implementing the [queued AR/navigation follow-ups](superpowers/specs/2026-10-24-client-review-followups.md). Physical rotation/field acceptance remains documented; the existing development client can exercise the committed JavaScript without another EAS build.

The final native Map/Profile check found that Home's retained Google location layer continued its own 5-second high-accuracy request on Profile. Gating `showsUserLocation` on existing screen ownership/readiness changed Profile from one target GPS request to zero in three ADB cycles while retaining the map. Full checks now pass **643 tests / 59 files** plus TypeScript/lint; Android export and independent review passed. Both original/fixed controlled cold starts survived. One earlier startup recorded a native Fabric delegate-dispatch SIGSEGV; it remained non-reproducible in the comparison and is documented as an unresolved native-runtime follow-up, not a fixed app-level defect. The phone was left stopped/screen off at low charge. No additional preview build was started.


### Enhanced floating AR information — 2026-10-24

Optimization PR [#21](https://github.com/mjfelecio/ARgala/pull/21) was merged as `101e450` before this independent feature branch. Selected or raw-radius-eligible labels now show approximate distance, selected/in-range state and actual address (or available description), while ordinary labels remain compact. Unsupported category icons and missing metadata are omitted. Selected-card inspection reuses the sheet's guarded Details handoff; manual selection and the sheet share the same provider ID. Fixed font-scaled lanes and clamped per-card widths preserve collision/safe-area bounds. Camera, sensor validity, raw FOV/radius, provider fields, request authority and cache retention are unchanged.

Meaningful red tests reproduced the missing rich geometry and selected-card inspection before implementation. Full `npm run check` passed TypeScript, zero-warning lint and **652 tests / 59 files**; Android export and `git diff --check` passed. Regressions cover real EN/KO/JA resources, absent/address/description metadata, enlarged CJK text, narrow/short viewports, stable selection, explicit Details handoff, matching cache age and zero extra Nearby/Details requests during local selection/sensor changes. Independent review found no confirmed issues. No native configuration, dependency or Edge changes require additional native/Edge checks.

ADB verification was attempted on the same Galaxy A53 / Android 16 with the existing Location 57.0.22 development client and production-mode Metro JavaScript. Repeated USB reconnects dropped the reverse tunnel and caused an Android `Unable to load script` failure before card rendering. LAN Metro was then available, but the phone was securely locked at **4% battery** (USB charging, about 37.8°C), so interaction was stopped, ARgala force-stopped and the display turned off. This does **not** establish physical appearance, bright/dark readability, camera-return behavior or outdoor sensor performance for these cards. Those remain device/UAT gates; no preview APK was built. The earlier native Fabric delegate-dispatch crash also recurred during pre-card testing and remains a baseline native-runtime investigation, separate from the bundle-loading failure.


### Combined client-review smoke and selected-only follow-up — 2026-10-24

The owner requested merging after brief page crash checks, deferring field refinement, and explicitly authorized one preview APK after all merged changes. PR #22 merged as `f6e5f49`; PR #23 merged as `a6d943d`. Their combined tree passed typecheck, lint, 682 tests and Android export before the final presentation follow-up.

On the reconnected Galaxy A53 / Android 16, production-mode JavaScript in the existing development client opened Walking Directions, returned a real 240 m / about 3 minute route, displayed the native map, expanded the sheet and preserved the process. Start Navigation briefly rendered when qualified; later GPS quality withheld it with the expected guidance, so active walking/Start/Stop was not physically established. AR opened with the 120–140° header, native camera operation (AppOps running), returned nearby results and the sheet without an observed crash in this window. The camera faced a dark surface; no physical floating-card readability/interaction claim follows. ADB reconnected repeatedly; charge fell from 3% to 2%. App was force-stopped and display switched off. The older intermittent native Fabric crash remains a runtime follow-up, not a claim of crash freedom under all conditions.

Before starting the approved preview build, the owner changed the presentation requirement: only the selected AR location may expand, and all labels should use the newer styling. Selected-only rich geometry/metadata and consistent semantic card styling preserve raw eligibility, stable provider IDs, field of view, stops and query authority. Four focused regression assertions failed against the prior presentation before the fix. Outdoor sensor/route calibration, bright/dark card legibility and sustained native stability remain deferred field work.

Selected-only follow-up verification: 76 focused AR tests and final full `npm run check` passed TypeScript, zero-warning lint and **682 tests / 61 files**. Independent scoped review found no regression. Android exit-info confirms the 08:43 and 08:46 smoke processes ended with USER REQUESTED / FORCE STOP; no new crash entry appeared for those sessions. Physical floating-card styling and active walking remain deferred.

### ACLC M1 Viro native feasibility preparation — 2026-10-25

Branch `spike/aclc-viro-native` starts from `16cd406d60cf`. The approved blueprint/plan and two lifecycle clarifications are recorded in `94ffce3`; `3fd9867` pins/configures Viro 3.0.3, and `25969bf` adds the explicit development-square flow. M1 is **prepared, awaiting specific development-APK approval and physical Gate A**, not physically complete. No downstream ring/proximity implementation or APK build was started.

The dependency's declared Expo 57/RN 0.86/React 19 peers match the installed versions. Its plugin selects AR only with no cloud provider. An actual generated-manifest regression exposed Viro's required-camera feature; a small config plugin normalizes camera/AR features to optional, preserving ordinary map availability. SDK 57 manifest mods execute in reverse registration order, so the normalizer is listed before Viro. Existing Maps/Camera/Router patches, source-built Expo Camera, public Maps key injection and microphone/background-location blocks remain intact. CNG's generated `android`/`ios` package-script edits were restored; native directories remain ignored and were not hand-edited.

Profile exposes the signed-in test only with `__DEV__` and `EXPO_PUBLIC_VIRO_SPIKE=1`; its route repeats the guard, and Start is explicit. Native Viro evaluation occurs only after capability/permission checks, measured bounds and stack-transition readiness. No GPS watcher, paid Places/Routes call, destination fact or admission token is added by the spike. One square is captured ahead at first NORMAL/horizontal pose, stays fixed in its native frame, reacts to taps, dims during tracking loss and retains its pose/tap state on same-frame recovery. It is not the M2 translation-following ring. M1 requires explicit Retry after every background/blur; production location admission and live-session restoration remain later work.

Focused red/green regressions cover configuration, raw support enums/missing native integration, shared actual camera-request activity, passive permission reads, deadline/late callbacks, measured scene/installed SDK focus/transition gates, same-frame tracking recovery, release/dead-route guards and actual EN/KO/JA permission/fallback/recovery/language-change UI. Independent read-only review found two Important permission bugs: a delayed read could prompt after blur, and a hung passive read could disable Retry indefinitely. New regressions reproduced both, then passed after ownership revalidation immediately before prompting and separate retirement of passive reads. Existing prompt deduplication remains covered. A Minor queued old tracking-status callback issue is explicitly deferred: it can briefly change guidance during Retry but cannot grant readiness/admission or move the square; fence it before production M3.

Checks performed on the final application code:

- `npm run check`: **passed**, strict TypeScript, zero-warning ESLint and **720 tests / 65 files**. The isolated unchanged baseline passed 682 tests / 61 files. An intermediate import-order lint warning was corrected before the final full check.
- `npm test -- src/features/destination-ar`: **37 tests / 4 files passed** after the review fixes.
- `npx expo install --check`: **passed**, dependencies up to date.
- `npx --yes expo-doctor`: **21/21 passed**.
- `npm run check:native-patches`: **passed**, zero files updated.
- `npm run check:android`: **passed**, including new AR-optional metadata/features assertions and existing permissions/Maps/EAS profile assertions.
- `npx expo prebuild --platform android --no-install`: **passed** in the isolated worktree. Generated Kotlin/Gradle declarations include AR-only package registration and existing Fabric/Hermes configuration.
- `npm run export:android -- --max-workers 2`: **passed**, Metro/Hermes Android export, **8 MB**, repeated after the permission fixes. This is not an APK.
- `git diff --check` and staged whitespace verification: **passed**.
- Local `./gradlew :app:processDebugMainManifest --no-daemon --console=plain`: **blocked/failed** at project configuration because `ANDROID_HOME` points to nonexistent `/home/kirbysmashyeet/Android/Sdk`. Gradle plugin compilation ran, but no final merged manifest, app-native compilation or APK was produced. Validate merged manifest/permissions and native compilation in the specifically authorized EAS development build; do not claim this task passed.

No Edge code or limiter migration changed; no live provider, APK/device, ARCore installation, native tracking/touch/font/preview/performance or ACLC field GPS test was performed. The existing Galaxy A53 is only a candidate device; previous Expo Camera evidence is not Viro evidence. Its current charge/AR services and the intermittent baseline Fabric issue still need the controlled physical check. Use the [ACLC native checklist](aclc-ar-device-testing.md); request approval for the specific `development` APK before building. All physical scenarios are currently NOT RUN.

### ACLC M1 approved native development build — 2026-10-25

The owner explicitly approved one EAS Android development APK after preparation and deferred ADB testing because the phone is unavailable. CI [40172052234](https://github.com/mjfelecio/ARgala/actions/runs/40172052234) passed on the approved `fa29e8e76f20750582e5fcea04e96840640eea20`. EAS CLI 25.3.0 submitted exactly one build using the existing `development` environment/profile and remote keystore with `--freeze-credentials`. [Build 91f33401-365b-4ec0-b0c2-23c1f0c4ec25](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/91f33401-365b-4ec0-b0c2-23c1f0c4ec25) finished successfully at `2026-10-25T07:43:18.768Z` (15:43 Asia/Manila); Gradle logged **BUILD SUCCESSFUL in 17m 30s**, including manifest processing, native compilation and `assembleDebug`. No app code, native configuration, signing credentials or dependencies changed for this build.

[Development APK](https://expo.dev/artifacts/eas/xCwGwSwy5ztzenU8RU19Z06JjtsDUhrH3bOPLc8VdUw.apk), 308,575,060 bytes, SHA-256 `0b756a3f883042a70c70d44d28d44fffad4a726828867e881a1d0a5daa5dff95`. The CLI-authenticated artifact download succeeded after an unauthenticated direct request returned 403. A checksum-verified local copy is retained at `/home/kirbysmashyeet/.cache/argala/builds/91f33401-365b-4ec0-b0c2-23c1f0c4ec25/argala-development.apk`. The final packaged manifest was inspected with Android AAPT2: correct package `com.mjfelecio.argala`; camera and AR-camera hardware optional; ARCore metadata optional; camera permission present; microphone/background-location permissions absent; native Maps key metadata present without recording its value. The APK contains arm64 Viro renderer/ARCore libraries and the Viro package/module DEX classes. This closes the cloud native compilation and final-artifact configuration checks that were unavailable locally because the Android SDK directory is missing. It does **not** establish runtime ARCore support/initialization, tracking, camera aspect ratio, native glyphs, taps, performance or live providers.

Fresh `npm run lint` and `npm run typecheck` passed during the build. No tests beyond the already-green source/CI baseline were needed for this build-only task. No ADB command, installation, emulator/simulator session or physical/on-site test was performed. The phone remains unavailable per the owner; [physical Gate A](aclc-ar-device-testing.md) remains pending and all physical scenario results stay NOT RUN. No downstream M2 work or additional APK build was started.

### ACLC M1 physical startup and touch correction — 2026-10-25

The owner made the Samsung Galaxy A53 / SM-A536E (Android 16/API 36, font scale 1.1) available for ADB testing. The already-installed APK exactly matched approved build `91f33401-365b-4ec0-b0c2-23c1f0c4ec25`, SHA-256 `0b756a3f883042a70c70d44d28d44fffad4a726828867e881a1d0a5daa5dff95`; it was not reinstalled. Existing authentication/preferences were retained, and the real Google map and Profile/Settings opened. Google Play Services for AR was already installed at 1.44.241490493; no install/update prompt occurred. The test used the isolated worktree's opt-in JS through Metro/ADB reverse, not a second APK build.

Native tracking reached NORMAL with a valid first horizontal pose (“Tracking ready”), and the owner confirmed a live camera and square on the phone. An initial ADB capture appeared black behind the utility controls; the owner's physical observation established that the camera/square were visible. The owner then reported that tapping did not respond. With only the React Native utility overlay temporarily removed after readiness, the unchanged Viro square click handlers produced “Tap received.” After restoring the controls with a content-height top overlay instead of the previous full-screen safe-area bounds, the owner confirmed one successful interaction with controls visible. Top/side safe-area protection and the full measured native scene remain intact. The diagnostic removal was reverted; there are no frame/coordinate logs or camera screenshots in Git.

This was an isolated touch-path improvement; reliable interaction was not established, and the later hold-versus-short-tap distinction prevents attributing repeatability to this overlay change alone. Existing mocked native-renderer tests cannot reproduce Fabric hit routing, so no class-name assertion or direct callback invocation is presented as proof of this fix. A focused independent read-only review found no material issue in the layout correction and noted that existing non-scrollable preflight overflow at extreme fonts/short screens remains unverified.

Home/background disconnected the camera. Returning displayed the interrupted state with explicit Retry and did not automatically mount another native scene. A later startup without a usable tracked pose reached the localized 20 s timeout and released the camera. This was not classified as unsupported hardware. A development-client Reload briefly attempted to load a missing embedded script; reopening the same approved client through its Metro URL recovered without data/permission resets or a new build. Discovery remained unsearched; no Places/Routes action was initiated by the spike.

Fresh checks after the JS correction: `npm test -- src/features/destination-ar` **37/4 passed**; `npm run check` **passed**, including strict TypeScript, zero-warning ESLint and **720 tests / 65 files**. No dependency, native configuration, Edge code or build artifact changed, so those previously successful checks were not repeated for this layout-only correction.

The owner subsequently confirmed **stays in place with parallax** after yaw and sideways movement, then **tracking lost, then same square and tap state** after covering the rear camera, turning the phone and recovering. These brief physical checks pass for the world-fixed square and retained orientation/tap state. They do not establish extended walking/performance. Battery began at 25%; the last reading before the permission checks was 19% / 38.9°C.

ADB briefly disconnected before the first Exit/revocation commands; those commands did not execute. The connection returned, Profile and camera disconnect were observed, and restoring ADB reverse recovered the development-client Metro connection. With the camera revoked through ADB while backgrounded, Start showed contextual Allow guidance without an OS prompt or camera mount. Explicit Allow opened the real Android permission dialog. Choosing Don't allow produced interrupted/Retry; another Home/resume did not prompt or mount the camera. The resulting USER_FIXED flag was cleared and the original granted camera permission/flags were verified restored exactly. Exit returned to Profile and Explore/map reopened with no camera connection. Final Home leaves the app backgrounded; original stay-awake setting remains `0`. Final battery was 17% / 39.5°C, so no extended tests ran.

**Physical Gate A is still pending:** missing/outdated AR-services installation/decline and the denied-settings UI were not exercised; post-restoration tracking was not rerun. Native font identity/CJK, large-font/outdoor readability, remaining preview/theme checks and live POI Details/Directions are not established by this session. No ACLC on-site GPS or production admission was tested; no M2 code was started. See the [scenario record](aclc-ar-device-testing.md).

Follow-up correction: after the isolated successful tap, the owner reported taps were still very unreliable across text/panel/border. The bounded-overlay change does not establish reliable interaction. Repeated native input delivery was investigated further below; short taps remain an accepted temporary platform limitation.

### Owner-approved temporary held interaction — 2026-10-25

The owner clarified that reliable alternation required longer holds; ordinary short taps still failed. Do not interpret earlier isolated successful clicks as short-tap acceptance. The shared parent click owner fixes cancellation across the square’s text/fill/border (three focused regressions failed first, then passed), but does not fix the pinned Android recognizer. Exact packaged AAR bytecode confirms the 50 ms stationary-press gap in `ViroTouchGestureListener`; see the [device record](aclc-ar-device-testing.md#temporary-hold-interaction-decision-and-offline-follow-up).

At the owner’s explicit direction, native correction is deferred and **hold briefly, then release** is the temporary prototype instruction. EN/JA/KO live/label copy now uses held interaction guidance. Native label font size was reduced after capture confirmed the old text was clipped; this final size/readability is not device-verified. Existing typography family, geometry, provider safeguards and native runtime remain intact. Temporary event/state diagnostics and the native-correction draft were removed; no Viro binary, Gradle export, native patch runner or dependency changed. No new build was requested or started. Further ADB work stopped when the owner needed the phone.

Final offline checks: `npm run check` passed strict TypeScript, zero-warning ESLint and **727 tests / 65 files**; focused destination-AR checks passed **44 tests / 4 files**; `npm run check:native-patches` passed with **0 files updated**; `git diff --check` passed. Independent read-only review found no material code/test issue; evidence wording was corrected to avoid attributing short-tap reliability to isolated interactions. Physical Gate A remains pending, including final held-interaction copy/size, AR-services cases and outstanding presentation checks. M2 and ACLC GPS integration were not started.

### Resumed device verification and development loading failure — 2026-10-25

The owner made ADB available for final hold-guidance/text-size verification of `3b764ef` on the existing Galaxy A53 development APK (7% battery, USB charging). Start initially showed the development render error `Could not load bundle` for the lazy AR module. The app process remained alive and the Android crash buffer was empty; the ADB Metro reverse mapping had disappeared. Restoring forwarding and preloading the exact module cleared that loading error without app/native code changes or a new build.

The next attempt connected the camera at 18:37:19 and released it at 18:37:37 when the first tracked horizontal pose was not reached before the startup deadline. The localized timeout/Retry UI was observed. A synchronized owner-held upright Retry was requested; while awaiting it, the camera was off. Final readability and held-interaction acceptance remain pending. This is not a passed startup/interaction check or proof of an Android renderer crash. Original camera grant/flags remained unchanged.

Fresh typecheck and zero-warning lint passed. The application source is unchanged from the previously validated 727-test commit, so no full-suite rerun was required for this evidence-only update. [Detailed scenario record](aclc-ar-device-testing.md). Gate A and M2 remain pending; no native correction, APK build or ACLC GPS verification was performed.

### Held interaction accepted with finger-pad technique — 2026-10-25

Following the synchronized upright Retry, the owner reported the updated held interaction was much more stable and **passable**, with better results using more of the finger pad. This clears the pending owner-held retry/interaction observation from the previous entry. It does not establish touch-area causation, reliable short taps or universal gesture performance. Native font identity/CJK and full-label readability were not separately scored.

The camera connected at 18:49:46 and disconnected at 18:54:06 after Home; release was verified. EN/JA/KO live guidance now briefly suggests the finger pad while retaining hold/release. Native touch handling, scene geometry and hit area are unchanged. The wording has automated locale/screen coverage; separate phone confirmation of this last copy edit remains pending. No native correction or APK build was started. The broader physical checklist remains partial; no M2 or ACLC GPS implementation was started.

Final checks for the finger-pad copy update: `npm run check` passed strict TypeScript, zero-warning lint and **727 tests / 65 files**; targeted screen/localization checks passed **13 tests**; `git diff --check` passed. No native/dependency or Edge changes required additional build/provider checks.

### M1 merged; M2 development ring prepared — 2026-10-25

The owner explicitly authorized merging PR25 and starting the next task. PR25's validation passed at288c598 (CI40186957578); it was made ready and merged with incremental history preserved as321dbc93c777f8c360ce98c2631098e7fcbf8e95. M2 uses the existing managed worktree on `feat/aclc-information-ring`; no replacement app was scaffolded and the main checkout's unrelated files were left alone. M1's passable held interaction and demonstrated native tracking are accepted as the development feasibility checkpoint; outstanding device cases are not retroactively marked passed.

Commits716e5ff/f7c9bb2/1cf0a2b add pure ring/focus geometry, grapheme-safe reading foundations and the separately guarded native ring route. The M1 square route remains. Native pose publications avoid per-frame React/root updates; initial yaw stays fixed, focus captures current view once, native controls page/reflow text, and same-frame recovery preserves basis/focus/page. A zero-origin native parent keeps moving/animated coordinates consistent with the pinned bridge's internally anchored direct scene child. All mock body text is visibly development content in EN/JA/KO; no ACLC facts, coordinates or media were invented.

One pure-JS MIT dependency, unicode-segmenter0.17.3, was installed through Expo because Hermes cannot be assumed to offer Intl.Segmenter. No Viro version, native patch, permission, provider, authentication, general preference or build configuration changed. Reading size alone uses a separate local key. No new APK was built. The existing development APK is being used for the separately recorded physical check.

Initial full validation passed769 tests/71files with strict TypeScript and zero-warning lint; the AR suite passed86 tests/10files, Expo install check passed and Doctor passed21/21. Android Metro/Hermes export passed at8MB. An intermediate full-suite failure was the explicit app-stack route contract needing the new guarded viro-ring entry; it was updated before the green run. These checks do not prove native tracking, animation timing, font fit or GPS.

Independent read-only review found no Critical issue and two confirmed defects: Close could target an old ring location during translation, and a remount read could race pending size writes. Focused red regressions reproduced both. The fix animates Close in a ring-following frame, gates the native coordinate handoff until commit, and orders reads after queued writes. Narrow review also exposed unchanged declarative zero coordinates failing to reset imperatively translated parents. Explicit layout-commit resets now cover both panel and ring origins. Six added regressions were observed failing before their corresponding fixes; targeted scene/controller/store checks passed26 tests. Fix commit9968e70 preserves these changes. Final `npm run check` passed **775 tests / 71 files**, strict TypeScript and zero-warning lint. The final Android export passed after the origin-reset fix; `git diff --check` passed. No APK compilation or GPS verification is implied.

Physical Gate B is incomplete. ADB and a private capture on the existing Galaxy A53 APK confirmed a live camera and Overview tile at20:38; the phone was13%, USB charging. This is rendering evidence only. The owner confirmed Overview ahead and History right. Home released the camera (empty active-client list), and return showed explicit interrupted/Retry UI. Focus/readability, full rotation/translation and same-frame ring recovery remain pending. All native fit/handedness/CJK/transition/performance checks remain in the [M2 checklist](aclc-ar-ring-device-testing.md); the prior M1 held-square result is not ring proof. Native correction remains deferred, and no M3 production session/admission, map/proximity integration or on-site GPS claim is made.

### M2 first device findings and presentation correction — 2026-10-25

The owner confirmed Overview ahead and History to the right, then reported focus works but text is blurry/small and controls, especially Close, are difficult. The owner explicitly corrected an initial answer: the problems were text and interaction, **not clipping/off-screen content**. Focused world stability, full translation/rotation and reading acceptance are not passed. Home released the camera and return required explicit Retry.

The pinned bridge passes fontSize to native bitmap text generation; the original3–8 point sizes match Viro's documented low-resolution blur risk. A shared M2-only text adapter now rasterizes8× font/layout dimensions with reciprocal scale, preserving world-space bounds, typography and pagination. Visible native controls are taller, labels larger and rows separated; Close is wider. This is a presentation/affordance correction, not a native recognizer change or proof of reliable short taps. It does not change the approved hold/release limitation. The low-battery phone was backgrounded during offline work; an explicit brief retry was offered on the existing APK.

Two regressions first failed on the low-resolution texture and undersized action surface; after the correction the real-scene suite passed19 tests. Final `npm run check` passed **777 tests / 71 files**, strict TypeScript and zero-warning lint; Android export passed. No new native/configuration/dependency change or APK build. Physical sharpness/interaction acceptance of this correction remains pending.

### M2 control-column and text-rectangle correction — 2026-10-25

The owner confirmed the higher-resolution text is readable, then reported an opaque-looking rectangle behind text at some angles and complete failure of one control column, with the working side changing by selected panel. Pinned Viro hit-test source showed the decorative panel geometry still competing through axis-aligned bounding boxes, even without handlers. An analytical ray/AABB reproduction with the actual panel dimensions confirmed background-before-button hits at oblique headings; it is mechanism evidence, not a replay of the owner's pose.

Fix0f683f0 explicitly removes decorative/disabled geometry from input, uses accurate triangle hits on enabled visible tile/button fills and retains one existing parent click owner. Explicit background/fill-before-glyph orders address transparent text quads writing depth before their backplates. Native recognizer timing, visible control dimensions and the approved held interaction are unchanged in this fix. No new dependency, configuration, native patch or APK build.

Five new regression cases failed before the relevant fixes, then passed. Scene fixtures now clone actual locale resources so the intentionally oversized-content case cannot contaminate later tests. Initial full validation caught a test-only TypeScript host-node comparison; after correcting its type, `npm run check` passed **782 tests / 71 files**, strict TypeScript and zero-warning lint. Android export and `git diff --check` passed.

On the same Galaxy A53/existing APK plus current Metro, the owner answered **“Both sides work; rectangles gone”** after the requested brief control sequence. This verifies the two reported symptoms in that trial. It does not pass all panel/size/locale combinations, tracking recovery, outdoor contrast or the rest of Gate B. Camera connected21:12:52, disconnected21:14:18, and its active-client list was empty after Home. Battery ended6%, USB charging/38.4°C; device work stopped. [Detailed record and remaining gates](aclc-ar-ring-device-testing.md). PR26 remains draft; M3/admission/GPS integration has not begun.

### M2 merged; M3 session lifecycle prepared offline — 2026-10-25

The owner authorized PR26 merge and proceeding. Its exact head812f8d3 passed GitHub validate40196806148; it was made ready and merged with incremental history preserved as956ecfc1fdcdf7c74116596c029c73ce2a76b007. The existing managed worktree now uses feat/aclc-ar-session. A fresh check of the merged baseline passed782 tests/71files, strict TypeScript and zero-warning lint. M2's brief owner trial passed readable text, both control columns and removal of text rectangles; its broader physical checklist remains partial.

M3 commits7b8a916/d7f2137/9a892a4/09d089a/1c29b5c add the execution plan, pure pending/established session model, foreground startup policy, logical scene restoration/reveal and guarded route integration. Session identity binds admission ID, selected destination, principal and provenance. Pending entry is revalidated after native module resolution and before native mount. Only tracking-ready establishes live restoration authority. Camera ownership ends on blur/background/Exit; brief live-session return restores logical panel/page from a fresh frame after passive grant checks. Interrupted initial or recovery startup requires explicit Retry; expiry is exactly300000ms and clock rollback fails closed. The original square, map/provider/auth boundaries and existing preferences remain.

The real reading controller stays above disposable native rendering, preserving unsaved size and save errors across native remount. Same-frame tracking recovery keeps ring/focus orientation; remount uses no old transforms. A first-use approximately2.4s reveal starts after ready, pauses on lost tracking, supports Skip and respects reduced motion. Only a dedicated introduction completion flag is added to device persistence; no admission, location, pose, provider data or camera frames are stored.

Regression evidence includes initial missing modules, denied final gate, expired ready, fresh-frame logical restoration, reveal timing, intro errors and queue ordering; focused failing cases were observed before their fixes. Additional final audits reproduced callback-only rerenders invoking interruption twice and a missing admission-ID identity guard; both were fixed with regressions. A test-only old ReactTestInstance lookup after unmount was corrected to capture the callback beforehand. Test fixtures use installed Router focus hooks/transition readiness, actual EN/JA/KO resources, real session/hooks/screens and mocked native/auth boundaries. They do not establish real camera tracking, permission activities or GPS accuracy.

Final local `npm run check` passed **849 tests / 75 files**, strict TypeScript and zero-warning lint. Targeted startup/real-screen verification passed37 tests; the final identity/model/hook/screen run passed51. `npm run export:android` passed:2848 modules,8.1MB Android Hermes bundle. `git diff --check` passed. No native dependency/configuration/SDK or Edge change required a new APK/provider/limiter run. These are automated/JavaScript results, not native compilation or physical verification.

The owner explicitly stopped ADB verification and deferred hardware work to2026-10-26. No M3 device verification was run. The camera was already released in the M2 trial and the task Metro server was stopped; no subsequent device commands were used for M3. The [M3 physical checklist](aclc-ar-session-device-testing.md) records all M3 rows NOT RUN. In pinned Viro, renderer startup failures are logged without a JS callback and supported install states are collapsed; interrupted startup offers Retry and silent native failure falls back to the bounded localized timeout. Precise install/update/decline classification remains an integration limitation, not an invented SDK event or passed device case. Native gesture correction and new APK builds remain outside this change.

M4 owns real selected-destination entry/GPS integration and approved ACLC activation coordinates/content/provider association. Missing inputs do not block this labeled development candidate. No production geographic admission, outside-radius field trial, on-site GPS accuracy or complete Gate B acceptance is claimed. Independent review and draft PR follow this prepared checkpoint.

### M3 independent review fixes and final offline candidate — 2026-10-25

Independent read-only review of956ecfc..d8a8bb2 found no Critical or Minor findings and two Important issues: a partial wall-clock rollback could extend restoration, and LIMITED/UNAVAILABLE offered no explicit tracking Retry. The reviewer reproduced both against the actual model, ran61 focused tests across four files and made no mutations/device calls. The M4/physical/native-classification limits were appropriately outside its verdict.

One fix pass,160fd59, adds an independent in-process elapsed deadline alongside wall time, reschedules early expiry callbacks and prevents stale suspension timers from closing a recovered live frame. Explicit localized Retry tracking now retires the limited frame, retains reading progress and established admission, and acquires a new pose. It does not restart merely on tracking loss; interrupted recovery retains the original grace and still requires explicit Retry. Six focused regressions were observed failing before fixes; additional actual EN/JA/KO recovery-UI coverage passed.

Final local `npm run check` passed **857 tests / 75 files**, strict TypeScript and zero-warning lint. The corrected model/hook/screen run passed57 cases before the two additional locale cases entered the final suite. Post-fix `npm run export:android` passed2848 modules and an8.1MB Hermes bundle (`entry-29f614392076f72126a6383cc046f07c.hbc`). `git diff --check` passed. The final fix pass is covered by implementer-run regressions/full checks; no second independent review is claimed.

M3 is **prepared, awaiting physical verification**. At the owner's explicit request, all ADB/device work remains stopped until verification is resumed tomorrow; Metro is off and no M3 APK was built. All [M3 device scenarios](aclc-ar-session-device-testing.md) remain NOT RUN. No M4 production admission/GPS/content integration has begun; precise native startup-failure classification retains the documented pinned-SDK timeout/Retry limitation.

## 2026-10-27 — M4 arrival foundation and M5 map preparation

Owner reports the ACLC ring prototype works well. This is not a blanket lifecycle/GPS pass. No ADB commands, native build, installation, camera capture, on-site GPS test or paid provider request ran in this stage.

- Approval-aware pilot metadata preserves D01–D09. Owner supplied an approximate entrance and explicitly selected the Maps place point as the activation center; see `docs/aclc-pilot-inputs.md`. Radius remains a 50m trial.
- Foreground arrival consumes exact continuous-watcher position/accuracy/timestamp independently of later one-shot fixes. Three distinct readings over six seconds, conservative containment, freshness/quality/jump guards, expiry, invitation dismissal, and corroborated exit are deterministic hypotheses awaiting field calibration.
- Thirty-second single-use entry handles bind selection/principal and revalidate pending first mount. These are prepared interfaces; the real destination scene is not wired yet and no current production Launch action is exposed.
- Independent read-only review of `06f972b..cd4b7e8` found one Important retained-callback ownership bug. Root reproduced a failing actual-hook regression and fixed it in `ff8850c`. No second independent review of that fix is claimed.
- ACLC card now opens the retained existing map/minimal sheet, including without GPS. Delayed map readiness preserves the requested center. Directions uses the separate approved entrance and explicit featured context; its existing GPS owner feeds arrival without another watcher. Provider matching is exact approved-ID only; none is yet approved for ACLC. Legacy generic AR route is dormant and mounts no camera or GPS; implementation is preserved.
- Rich featured copy is withheld from prearrival 2D details. Ordinary provider details remain unchanged. Arrival UI/locales are prepared; approved factual content remains absent. Research draft preparation is separately authorized, not content approval.
- Final checks at this source state: `npm run check` passed **902 tests /81 files**, strict TypeScript and zero-warning lint; `git diff --check` passed. M4 Android export passed before the M5 map changes; a final M5 export remains pending. Earlier intermediate RED runs are superseded by the final successful run.
- M5 remaining: selected-destination native entry/preflight handoff, restoration/Exit integration and release guard tests. M6 text/category/area search, driving preview/Maps handoff and M7 simulation/field gates remain outstanding. Do not report the complete vertical slice delivered.

## 2026-10-27 — M6 search/routes candidate and review fixes

- Added authenticated `places-search` and `route-preview` handlers. Shared auth, complete body/schema limits, atomic quota consumption, provider timeout/error mapping and explicit field masks remain in front of Google. The installed `walking-route` contract remains available.
- Free text, five bounded categories and viewport-derived Search This Area are explicit actions. Text Search uses supported type filtering/location bias with returned-circle containment; empty text uses typed Nearby. Area radius caps at5000m/20 results. With no GPS/known center, an explicit global text search supplies no invented center. Search results retain source response age for complete Details reuse.
- Mode selection is a draft until explicit Preview. Snapshots/cache reuse distinguish walking/driving; displayed mode/target drive Google Maps URLs with no origin. Existing local walking progress remains a separate walking-only action. Universal HTTPS linking provides Maps/browser handling; rejected linking leaves the preview and localized recovery.
- Independent immutable review `ec0ef9b..ed4fcd7` found three Important no-GPS/attribution defects. Root observed four focused failures, then fixed viewport-vs-physical proximity display, GPS-independent Directions/search retry and global-result attribution. Inspection of sibling results surfaces also required the existing Google Maps logo on this new list; its regression failed before the fix. Reviewer Minor wrong-mode loading/error copy was regraded as a material known-error contract and fixed with actual EN/KO/JA resources and `EdgeRequestError` coverage. No second independent review is claimed.
- Final `npm run check`: **931 tests /84 files**, strict TypeScript, zero-warning lint, all passing. `npm run check:edge` passed all five handlers; `npm run lint:edge` passed13 files after correcting the async wrapper's await. `git diff --check` passed. M6 Android export remains pending.
- **Not deployed or tested live:** both new Edge endpoints. No provider request, external device Maps launch, native build, APK installation, ADB action, AR tracking or real GPS verification ran. Deterministic provider/native mocks establish contracts, not live credentials, route accuracy or field arrival.
- Research draft: `docs/content/aclc-research-draft.md` contains sourced EN/JA/KO text, uncertainty, a candidate provider ID and no licensed campus image. It is unapproved and not in the production manifest.

## 2026-10-27 — selected-destination integration and deployed endpoint auth

This entry supersedes the earlier same-day prepared/unwired/not-deployed status.
The owner restored Supabase access; configured application host and linked project
matched `dhjlcvviiscuuzjtzxor`. CLI2.122.0 deployed only `places-search` and
`route-preview` using `--use-api`, both successfully. Existing endpoints, secrets,
DB schema and limiter were unchanged. Live POSTs with missing and bogus bearer
tokens returned401/`UNAUTHORIZED` on each new endpoint (four rejection checks).
No authenticated paid Google request was made; credentials/provider success,
route accuracy and Android Google Maps handoff remain unverified.

Principal-scoped admission now connects retained featured-map/Directions selection
to the actual native ring route. Source leases, single-use transfer, pending
first-mount/first-ready freshness and selection/auth invalidation are covered.
Only established tracking-ready sessions stop initial-entry GPS and receive the
bounded live recovery exemption. Approved text renders directly with per-field
locale fallback. Draft research and geographic simulation require development
runtime guards, remain labeled, and never feed synthetic coordinates into real
arrival. The ACLC draft is scoped to `pilot-aclc`; published factual content,
licensed media and exact provider association remain unapproved.

Independent read-only review of `47a6f2f..74f5696` found two Important issues:
expired logical ownership offered an unrecoverable Retry, and other destinations
could load ACLC draft text. One fix pass makes expiry terminal with Back to
Explore/new handoff and guards the draft store, UI and lazy loader by destination.
Seven focused regressions were observed failing before fixes. Older expiry tests
were updated to require a fresh logical owner instead of reviving the expired one.
No second independent review is claimed.

Final `npm run check` passed **970 tests /90 files**, strict TypeScript and
zero-warning lint. `npm run export:android` passed with an8.1MB Hermes bundle
`entry-68274ca1d5ba5b229e40d305553f3a1a.hbc`. Edge typecheck passed all five handlers;
Edge lint passed13 files; `git diff --check` passed. No dependencies,
native configuration or recognizer changed. No ADB, APK build/install, Metro
startup, physical AR/GPS test, on-site calibration or device Maps launch ran.
Automated native/network mocks and an export do not establish those outcomes.

The owner reports the existing ring prototype works well. The integrated selected
flow and full M3 lifecycle still require the separate
[selected-flow checklist](aclc-selected-flow-device-testing.md); simulation is not
on-site arrival evidence. Later Passport/guest sync/reminder/offline/fallback phases
remain deferred. Current changes stack on unmerged draft M3 PR27.

## 2026-10-27 — integrated ACLC off-site device trial

Owner explicitly resumed ADB testing. Source `c09ce99`, Galaxy A53 SM-A536E,
Android 16/API36; existing installed version1.0.0/code1 APK SHA256
`0b756a3f883042a70c70d44d28d44fffad4a726828867e881a1d0a5daa5dff95`.
No APK build, native correction or recognizer patch. Battery36%, USB charging,
36.5°C at start. Metro ran with the development opt-in over USB reverse8081.
The first request preceded server readiness; USB transport later reconnected and
the development runtime remained blank. Re-establishing reverse and restarting
only this app loaded the current bundle; no application-code change was made.

Observed the existing signed-in map render, Featured Destinations including
preserved D01–D09 plus pilot-aclc, ACLC selection on the retained map, and the
explicit Simulate arrival action. The actual selected route displayed ACLC identity,
simulated-arrival disclaimer, live camera and Overview tile. Owner answered
“Ring opens and text is readable” after opening a tile with the accepted held
finger-pad technique. This is a partial integrated off-site ring/content pass,
not on-site geographic admission or complete locale/control coverage.

PR28's GitHub validate check passed in2m33s (run40488161834). That automated result
is separate from device observations. Authenticated paid-provider calls, Google
Maps launch, actual arrival accuracy/calibration, all locale/size combinations and
expired-session return remain unverified in this trial.

Background/return: first attempt was inconclusive (owner had closed the panel).
Repeated with expanded page3/3: Android reported `Active Camera Clients: []` after
two seconds in the background, then the owner confirmed “Expanded panel restored
on page3/3” after return. This verifies that brief recovery case on the recorded
APK/device; five-minute expiration and permission/install interruptions remain
pending.

Owner also confirmed same native-scene tracking loss → turn → recovery retains
original orientation and expanded page3/3. Exit returned to the retained selected
ACLC map, and Android reported no active camera clients afterward. Battery ended
35%, USB charging,37.0°C. These observations pass those brief scenarios only;
full field/lifecycle/locale acceptance remains pending.

Documentation-only evidence update: `npm run typecheck` and `npm run lint` passed;
`git diff --check` passed. No application code changed and no additional full
suite/export was necessary; the previously recorded970-test/Android-export and
PR28 CI results refer to the implementation candidate tested here.

## 2026-10-28 — merged ACLC slice; local guest travel journal

Owner authorized merging and continuing while ADB is unavailable. Fresh pre-merge
`npm run check` passed970 tests/90 files, typecheck and zero-warning lint. M3 PR27
merged as `d01ab9a154a4554d2559e8ab02f725cb94dd5979`, then PR28 was retargeted
to main and merged as `de429f3c80aa451d555875a6f18568d24bf9f00a`, preserving
incremental history. Existing GitHub validate checks were green for both. The
older installed gh CLI lacked match-head-commit and its edit path hit deprecated
Projects GraphQL; REST merge requests used the exact verified head SHAs instead.
No application rewrite, provider change or native build was needed.

New isolated branch `feat/travel-journal` adds an explicit durable guest mode,
ID-only Saved Places in existing map/details/Profile flows, and Tourist Passport
inside Featured Destinations. Guest mode is not a Supabase session: existing Edge
auth remains required for online discovery/routes. Curated/local browsing and
local GPS/AR authority remain separate. Account keys isolate progress; serialized
writes publish only after persistence; guest progress merges durably on sign-in.
Cloud sync is not implemented or claimed. Current UI states this limitation.

Passport is awarded only from an approved verified non-simulated entry's captured
tracking-ready event. Preflight, research drafts and development simulations do
not earn stamps. Retries replay an earned event rather than creating one. The
ACLC pilot is separate from the preserved nine-destination count. Bookmarks store
only exact Google Place IDs or independent curated IDs, never provider display
content/coordinates/media. Saved Google entry opens existing Details with explicit
recovery instead of automatic provider calls.

Independent read-only review of `de429f3..013864d` found two Important issues,
no Critical/Minor: stale pre-claim account migration and Passport retry exposed by
an unrelated bookmark failure before tracking-ready. Actual repository/provider
and retry regressions reproduced those failures, then passed in one fix pass
`5aebe0b`. No second independent review is claimed.

Explicit migration ownership rule: check the current owner after reads, immediately
before the first account write. Once claimed while current, the serialized
transfer finishes for that account even after sign-out; later accounts do not
inherit already-claimed guest data. Retirement before claim leaves the source for
the current account. Delayed account-write and guest-clear tests pin that rule;
no claim is made that AsyncStorage supports cancellation or atomic multi-key writes.
A failed account write retains the guest source, and failed clearing retries
idempotently. No account state becomes another account's visible journal.

Final `npm run check` passed **1006 tests /94 files**, strict TypeScript and
zero-warning lint. Final `npm run export:android` passed with8.1MB Hermes bundle
`entry-454803bc85ce94b83e3a9615fdf7fe65.hbc`; `git diff --check` passed. Focused
post-review repository/provider/selected-route tests passed34 cases. Existing Auth
UI tests now mock the native Router boundary; installed Router guards/reducers
and commit-before-navigation guest behavior have independent coverage. Initial
harness import/expected-route failures were corrected before the final full run.

No ADB, simulator, physical camera/GPS test, APK build/install, live paid provider
request, backend deployment/schema change or native dependency/configuration change
ran in this stage. Automated mocked storage/native boundaries and the JavaScript
export do not establish Android process-death storage behavior or physical layout.
The [local journal guide](local-travel-journal.md) lists the pending device checks.

Remaining approved phases: account cloud sync; trusted validated content update
publication and complete approved nine-place inputs; eligible unsupported-device
read-only fallback; per-destination opt-in background reminders; adaptive quality
and separately gated photo capture. Missing approved destinations/content/media
and real on-site GPS calibration remain genuine publication/field gates. No
research draft, guessed provider association or simulation was promoted to approval.

## 2026-10-28 — account journal cloud sync

Builds on open local-journal draft PR29 without merging it. Branch feat/journal-sync
keeps existing v1 public journals/storage keys and adds a validated v2 account
envelope: durable request identity/sequence, cloud revision and latest versioned
bookmark intents. Guest state stays local and retains its first-account claim
rule. New account requests use a captured bearer, not the SDK client's later
session; retiring a foreground owner fences network acknowledgement/publication.
Local saves remain available through network failures. Saved Places/Passport show
localized pending/syncing/synced/recovery states in EN/JA/KO. No Google display
content, coordinates, credentials, camera data or operation/location history is
stored by this feature. Passport remains application progress, not attested GPS.

Lost-response replay preserves a later remote deletion; remove→re-add during a
flight and overlapping guest saves remain explicit new intent. Conflicts preserve
unrelated remote changes and apply pending local intent without device-clock
ordering. Four reconciliation rounds and a15s complete network/read deadline are
bounded. Document/request/response and journal schema budgets remain enforced.

Commits8906f05 (durable protocol/repository),92e94a0 (SQL/isolated tests/CI),570f71f
(transport/controller/provider/UI) form the initial candidate. Fresh independent
read-only review of c02023f..570f71f ran the1041-test full check and SQL/module
reproductions. It found two Important issues and no Critical/Minor: temporary
add-before-remove overflow and unbounded client receipt admission before revision/
sequence validation. Root reproduced actual repository, SQL and known-error
failures, then fixed them in one pass b0f3e1b. No second independent review claimed.

Final reconciliation validates the completed keyed bookmark set once; true overflow
retains local state/flight. Receipt admission occurs only for accepted initial
namespaces, capped at128 per account under its row lock. Rejected fresh requests
allocate no receipt; a concurrent127→128 admission trial allows exactly one of
eight, and existing clients/replays work at capacity. No automatic eviction can
invalidate delayed replay safety. Capacity errors map from SQL54000 to a known
localized code and preserve local work. Tradeoff: another fresh device at capacity
needs account maintenance; existing clients are unaffected.

Final local `npm run check` passed **1045 tests /99 files**, strict TypeScript and
zero-warning lint. Post-review journal suites passed66 tests. `npm run test:journal-sync` passed real isolated PostgreSQL auth/RLS/direct-write/strict
payload/revision/replay/deletion/stamp/reset/concurrency/receipt-limit/cascade
checks; `npm run test:limiter` passed the existing32-call30-allowed/2-denied,
privilege/window test. `npm run export:android` passed8.2MB Hermes bundle
`entry-963fa52c7b39e84850f7f51e06ef9e03.hbc`; `git diff --check` passed. Initial
new test-harness TypeScript return/listener signatures and one lint style warning
were corrected before this final run. No new dependencies/native configuration.

Hosted access initially failed403 on project linking and the database login role.
Owner restored CLI database access. Configured host and explicit project ref matched
`dhjlcvviiscuuzjtzxor`; dry run listed only202610280001_journal_sync.sql. CLI2.122.0
applied exactly that additive migration with `--skip-vault`, no seeds/roles and
no historical migration repair or existing limiter/provider/secret changes.
Deployed source b0f3e1b; migration SHA256:
`97bf946c92ca09b1380c7264e79bf30adef7c45fe614e1e00a6c4d00cc5d77e4`.

Hosted metadata confirmed both RLS flags/owner read policies, denied direct
application writes, denied anonymous RPC execution, allowed authenticated
execution, public INVOKER wrapper and private DEFINER with pinned empty search
path, plus the recorded migration. Private schema probe returned406/PGRST106.
Live RPC POSTs returned401/42501 with missing bearer and401/PGRST301 with invalid
bearer. The final dry run reported upToDate=true/no pending migrations. Those are
hosted deployment/configuration/auth-rejection observations, not a successful
signed-in app sync or multi-device trial. No real app-account fixtures, paid
provider request, ADB/simulator/APK/Metro/device storage test ran.

Remaining checks: authenticated app round trip on two sessions/devices, offline
restart/response loss in the actual client, Android process-death/backup behavior,
and the previously pending AR/GPS field gates. See [cloud sync](journal-cloud-sync.md)
for reconciliation/ownership rules and deployment details. New sync work remains
independently reviewable; PR29 and this branch are not merged by this stage.

## 2026-10-28 — client-progress phone sweep

Source `3cffea9`, existing Viro development APK on Galaxy A53 SM-A536E/Android 16;
no new APK/build or application-code change. Owner chose the laptop-connected
development-server presentation. Fresh `npm run check` passed lint/typecheck and
99 files/1,045 tests. Full scenario/configuration details are recorded in
[client smoke evidence](client-progress-smoke-2026-10-28.md).

Observed real signed-in map/provider details, destination-centered discovery,
walking/driving previews and external Google Maps handoff. Maps first-use terms
were not accepted; active external navigation was not verified. Signed-in and
guest bookmarks survived force-stop/relaunch. Offline saving retained the local
reference and exposed sync failure; restored networking plus explicit Retry
synchronized. Owner sign-in merged the guest bookmark and synchronized. All test
bookmarks were subsequently removed and the account returned to its initial empty
Saved Places. Restored English after Japanese/Korean UI checks and retained 500 m
generic activation preference; original Wi-Fi/mobile-data states restored.

Explicit development arrival/Start reached live native AR and active rear camera.
Brief background released the camera, return reacquired it, and Exit returned to
selected ACLC map with no camera clients. Camera permission revocation showed
permission/Settings/Retry guidance; restoring the grant while backgrounded did not
automatically remount, and explicit Retry reached live AR. Android exit records
classify that termination as PERMISSION CHANGE; the other observed terminations
were deliberate FORCE STOP trials. No crash/ANR events or crash-buffer entries
appeared in the monitored 10:56:57–11:34:01 window (about 37 minutes including
intentional restarts/background waits). A real 318.2-second background trial
showed expired-session guidance/Back to Explore with no camera remount; returning
to the map and starting a new explicit simulated session worked. Help/Recenter
and Android Back did not crash; spatial correctness remains unevaluated. Turning
master location off showed recovery guidance; restoring it and pressing Retry
recovered. Passport remained empty after simulated sessions. Original permissions
(including flags), network settings and master location state were restored.
Final battery 35%, USB charging, 36.3°C; camera clients empty and app backgrounded
from selected ACLC map, Metro left running. Owner deferred hands-on ring/readability/recovery checks
until later. On-site GPS, actual journeys and two-account/device isolation remain
unverified; simulated/draft AR must never earn a stamp.

## 2026-10-29 — approved destination text delivery

Isolated `feat/destination-content` from main 62f6e15; implementation commits
6248313/bb13f57/61a5908. Preserved the owner's prepared main presentation checkout.
Existing catalog/approval schema, admission snapshot and HOP query/focus/error
patterns were inspected. SDK57 documentation URLs returned HTTP errors; Context7
primary Expo/TanStack/Supabase sources and installed Expo streaming-fetch runtime
were consulted. No dependency/native configuration change.

Protocol 1 validates versioned, approved, complete EN/JA/KO AR text for existing
IDs. Project-scoped single-value offline storage serializes installs, rejects
rollback/conflicting revisions and persists before UI publication. Source catalog
geometry, provider associations and licensed bundle media remain authoritative.
Featured Destinations offers an explicit authenticated update check; guest cache
remains local. Background/principal/unmount retire requests; entry issuance
captures the resolved text without replacing live admission ownership. No actual
destination text/media approval was invented or promoted.

RED→GREEN observations: absent model/repository/service/provider/RPC; malformed
SQL null ID/role fields; and admission initially unable to see the resolved text.
Focused content/admission tests: 44 passed; installed-navigation/selected-entry
fixtures: 27 passed after adding the production Query provider and using the explicit
content resolver. React Compiler ref/effect/global-state lint findings and fixture
TypeScript signatures were corrected. Final `npm run check` passed typecheck,
lint and 103 files / 1,077 tests. Independent whole-branch read-only review plus a
focused lifecycle follow-up found no material defect; reviewer did not rerun tests.

`npm run test:destination-content`, `npm run test:limiter` and
`npm run test:journal-sync` all passed in isolated PostgreSQL. Each now applies
the complete migration chain. New tests cover no seed, authenticated read/anonymous
and missing-user denial, denied client publication/direct table reads, strict
manifest checks, monotonic revision/withdrawal, forced RLS and preserved existing
RPC grants. These are not hosted bearer or physical-storage observations.

Configured HTTPS host matched project dhjlcvviiscuuzjtzxor. CLI 2.122.0
`db push --dry-run --skip-vault --project-ref dhjlcvviiscuuzjtzxor` returned 403
while initializing its database login role. No migration, secret, role, seed or
hosted content was changed. Owner was asked to restore CLI database access; local
implementation/review continued. Hosted RPC deployment/download, physical cache
restart and unchanged live native pages after an update remain separate pending
checks, along with actual approved content and ACLC field calibration. No APK
build, ADB or simulator verification was performed for this change.

See [content delivery](destination-content.md) for authoring, publication and
offline/withdrawal semantics. `npm run export:android` passed with 8.2MB Hermes
bundle `entry-feb942170ede7708d699a623d05a8d21.hbc`. Export does not establish a
native build, downloaded publication or physical-device operation.

### Subsequent Supabase retry — 2026-10-29

Owner requested another attempt. Configured project remained
`dhjlcvviiscuuzjtzxor`; CLI 2.122.0 dry run succeeded and listed only
`202610290001_destination_content.sql`, no seeds/roles. The reviewed source at
bb13f57 matched the working migration SHA256:
`119304286ef84e010b1ab8863ba965e74de4b7a5b3b2868ad2d01fb62b707a21`.
Applied exactly that additive migration with `--skip-vault` and no historical
migration repair, seeds, role changes, application-secret or provider configuration changes.

Read-only hosted checks confirmed the recorded migration, table existence,
enabled/forced RLS, denied authenticated direct table SELECT/INSERT/UPDATE/DELETE,
denied anonymous RPC and allowed authenticated RPC, INVOKER public wrapper and
private DEFINER with pinned empty search paths. Existing journal authenticated
execution and service-only Google limiter grants were preserved. Published
artifact count was zero. Automated assertions matched all expected metadata.

Live missing-bearer POST returned 401/42501; invalid bearer returned 401/PGRST301;
requesting private-schema data returned 406/PGRST106. No real account JWT or device
storage was read and no content fixture was published. These are hosted
deployment/metadata/auth-rejection observations, not an authenticated app download
or physical offline/update/AR proof. Fresh typecheck and lint passed; application
source is unchanged from the prior 1,077-test/SQL/export verification. Draft PR #31's
pre-deployment CI also passed. Main/presentation checkout remains unchanged.

The final CLI dry run reported upToDate=true with no pending migrations, seeds
or custom roles. Hosted deployment is no longer blocked.

## Supporting MVP implementation — 2026-10-30

The `feat/mvp-completion` increment starts at main `d46af1f`, after content
pipeline PR31 was merged and its read-only hosted migration verified. Baseline:
**1,077 tests / 103 files passed**. See [feature behavior and acceptance gates](mvp-completion.md)
and the [completion plan](superpowers/plans/2026-10-30-mvp-completion.md).

Changes add explicit one-shot background reminders, definite-unsupported on-site
reader with the blueprint D20 Passport exception, conservative scheduling-based
AR decoration reduction, AR-photo preview/save/share, and validated approved
bundled galleries. No destination content or media was fabricated or promoted.
No backend migration or Edge-function change belongs to this increment.

The implementation used installed SDK57/Viro3.0.3 sources and documentation for
native boundary decisions. Independent review found and drove regressions for
reader authorization reuse after resume, notification-handoff retry spinning
while storage was deferred, Android API24/25 notification-channel checks, and
missing gallery English-fallback notices. The reviewer re-read all four fixes
and the integrated capture/bootstrap/configuration/handoff paths and reported no
remaining confirmed merge blocker. Native runtime boundaries remain mocked.

Native configuration checks confirm optional AR, explicit opt-in background
location capability without a foreground location service, notification support,
no audio/broad photo-read/media-location permissions, and WRITE capped at API29.
The ignored generated native directory in the implementation worktree was
preserved under `.superpowers/preserved-native/` before clean CNG introspection;
no generated Android source was hand-edited. Compatibility check reports current
dependencies, Expo Doctor reports **21/21**, and Android configuration passes.

New native modules have **not** been built or installed for this increment. No
ADB or physical verification occurred. Historical device results for the existing
AR ring do not establish screenshot/gallery/share/background-reminder behavior.
These still require the specifically approved rebuilt APK and physical scenarios
listed in the feature guide. Unsupported-reader gating is automated evidence,
not evidence from an unsupported phone. JS scheduling tests are not native FPS
or thermal measurements. Actual ACLC GPS calibration and approved nine-site
content/coordinates/media remain outstanding input/field gates.

Final local verification on the reviewed source tree:

- `npm run check`: strict TypeScript, zero-warning ESLint, **1,212 tests / 114 files passed**.
- `npx expo install --check`: dependencies up to date.
- `npx expo-doctor`: **21/21 checks passed**.
- `npm run check:android`: passed with the new opt-in and save-only manifest contracts.
- `npm run export:android`: final Android Hermes export completed (8.5 MB bundle).
- `git diff --check`: passed.

The first integrated run exposed two Node test imports without native/auth/storage
boundary mocks and the previous blanket-background-permission assertion. Those
were updated to the approved optional-native and opt-in configuration contracts;
the final full check above includes their real-screen regressions. No backend
checks were rerun locally because this patch changes no backend code; PR CI runs
the complete Edge and isolated SQL validation matrix.

### Integration and first refinement

[PR32](https://github.com/mjfelecio/ARgala/pull/32) merged as `9880195` after
[CI 40915663866](https://github.com/mjfelecio/ARgala/actions/runs/40915663866)
passed the complete workflow, including Edge validation and all three isolated
SQL suites. Main's tracked tree matched the reviewed `ec66c48` tree exactly.
`npm ci` completed in the main checkout, applying all four dependency patches;
Android configuration passed and an offline Metro smoke on port8091 reached the
development-build QR screen. That temporary server was stopped. Ignored local
environment/reference files were retained; the prior generated Android directory
was preserved under `.superpowers/preserved-native/` so future CNG uses plugins.

The owner specifically approved one development APK from `ec66c48`:
[EAS 2cd68ffa-4cf1-4754-8762-c59ed01ec044](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/2cd68ffa-4cf1-4754-8762-c59ed01ec044).
Submission reused existing remote Android credentials and configured development
provider variables. At this checkpoint it is queued, with no APK/device success
claim. Physical acceptance remains pending.

Refinement begins with passing the explicit reminder-consent locale into Android
channel naming instead of always choosing English. Actual EN/JA/KO resources and
controller-to-native forwarding regressions failed before the fix; the targeted
reminder suite passes **48 tests**. A focused independent review found no issues.
This is JavaScript-only and changes no native capability or automatic permission
behavior.
The final refinement `npm run check` passes strict TypeScript, zero-warning lint,
and **1,216 tests / 114 files**; `git diff --check` passes. No dependency/native
configuration changed, so the approved native build is still sufficient to test
this JavaScript change through Metro.

## Unattended Android smoke — 2026-10-30

Owner authorized ADB testing without touching/moving the phone or assisting with
sign-in. Device: Samsung Galaxy A53 SM-A536E, Android 16; USB charging, battery19%
at start. The specifically approved development APK
[EAS2cd68ffa](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/2cd68ffa-4cf1-4754-8762-c59ed01ec044)
finished successfully from `ec66c48`. Downloaded archive309846604 bytes, SHA256
`ad5cc55cf6259bb4f93abd8ef9c0a702770aaa7a3045d850b8bc9d7de0403d0e`.
Installed with `adb install -r`, preserving data. Native version1.0.0/code1,
minSDK24/targetSDK36; installed update time2026-10-30 09:20:50 device local time.
Metro served main `2aff046`; subsequent JavaScript-only navigation fix uses this
same APK and adds no native capabilities. No second build was started.

Observed before the navigation correction:

- Cold launch completed; existing signed-in session survived install, the Google
  map and native location marker rendered, and no new fatal/JS exception appeared
  in the scoped test log. This is a smoke observation, not crash-free certification.
- Saved Places began empty. Explicitly saved ACLC, saw it listed with account
  sync status, force-stopped/reopened the app and found the bookmark still present
  with “Synced with your account.” This is a same-device/account UI round trip,
  not a multi-device conflict/replay or guest-merge test.
- Featured Destinations rendered Passport0/9. The explicit content-update check
  returned “No published update is available”; nothing was published or seeded.
- Real arrival stayed locked while waiting for fresh accurate continuous GPS;
  remote map selection did not unlock it. No mock GPS was injected.
- Reminder setup displayed the Android notification permission prompt. Later
  inspection confirmed notification/background grants and the app's requested
  state. Foreground return retained the selection without another prompt, and
  explicit Turn off restored the unselected state. No actual OS geofence Enter,
  background alert delivery or monitoring reliability is claimed.
- Development simulated arrival opened the real native preflight. Native AR
  acquired rear camera0; its stationary view was almost black and never supplied
  tracking-ready. Home released the camera (empty active-client list). Return
  showed explicit interrupted/Retry guidance with no automatic camera restart.
  Simulated entry is not proof of on-site arrival or an earned visit.

The normal Featured Destinations→map flow lacked View Details for featured
selections; reminder controls were reachable only through Saved Places→Open place.
The JavaScript correction restores the existing View Details action to the minimal
curated screen, carries the exact destination ID, guards focus/foreground and
returns before Google handoff/cache work. Ordinary Google Details behavior stays
covered. Actual-screen RED regressions reproduced the omission;55 map tests and
independent review pass. Full `npm run check`: strict TypeScript, zero-warning
lint and **1,220 tests /114 files**. Native maps/router/network boundaries remain
mocked in those automated regressions; physical recheck is recorded separately.

### Completion of unattended smoke and requested refinements

Live authenticated area search returned20 ordinary Google places. Ordinary-place
Details opened; explicit text search handled an empty device-centered result,
then explicit Search this area returned the requested place in the viewed area.
Walking and driving previews each displayed a real provider route/polyline.
Start Navigation opened Google Maps' first-use navigation notice. The notice was
not accepted; the test returned to ARgala. This establishes handoff, not navigation
on the road or route/accessibility accuracy.

Japanese and Korean Settings rendered and saved on the phone; English and the
existing500m device-local preference were restored. A test bookmark deletion while
Wi-Fi was off (mobile data already off; Android reported no default network)
remained available as a safe local edit with a localized sync failure. After a
process restart and Wi-Fi restoration, the deletion remained; explicit Retry sync
returned to Synced with an empty journal, matching the initial bookmark state.
The offline cold-launch UI did not finish before network restoration, so this is
not a separate offline cold-shell pass or a multi-device/guest merge result.

Reminder opt-in was turned off; original notification/background-location grants
were restored to false using ADB, and reopening did not initiate a permission
prompt. Fine/coarse location and camera grants, sign-in and existing data were
preserved. Wi-Fi1/mobile-data0 and original font scale1.1 were restored. No mock
GPS, factual publication, fabricated media, new login or additional APK build was
used. Scoped AndroidRuntime/libc and ReactNativeJS monitoring observed no unexpected
fatal or JS exception during the exercised flows; intentional force-stops and
permission-revocation process retirement are not crash evidence.

PR34 merged as426f941 after complete CI success. Its new direct Featured→map→
View Details path was then observed on the phone, reaching ACLC's minimal details
and reminder action without a Saved Places detour. Automated regressions cover retained map selection and
expanded sheet on return. The owner's subsequent panel, Directions
peek and Explore header requests are described in
[the refinement guide](ui-refinements-2026-10-30.md).

Refinement preview used the same installed APK and Metro on8082 from the isolated
worktree. Complete Directions primary actions were visible above system gestures
at font scales1.1 and1.3, including the optional mode-preview action. Original font
scale was restored. Compact Explore header and ordinary/featured map rendering
were observed. Native AR acquired/released the camera and offered interrupted
startup recovery, but the dark stationary view did not reach tracking-ready;
new panel comfort/other-tile native delivery and photo capture/save/share remain
unverified. Initial-startup retry completion/timeout was not established by this
run. Supported-phone tests cannot establish the unsupported-device reader.

Final source verification: `npm run check` passes strict TypeScript, zero-warning
lint and **1,254 tests /114 files**. Targeted RED→GREEN and independent reviews
covered current-interactivity and native-layout mount ownership, the shared
1.5-unit focus geometry, complete measured dock controls, and explicit compact
header search behavior. A first full typecheck caught a removed handleHeight prop
and a synthetic test tag typing error; both were corrected through the supported
installed handleStyle API/test boundary before the final successful check.
`git diff --check` passes. No backend/native configuration changed; CI repeats
Edge, Android export/config and isolated SQL checks before integration.


## Destination Stories implementation — 2026-11-01

Implemented the owner-approved selected-destination AR proposal on
`feat/ar-destination-stories`, based on `fe2f2db`, in an isolated managed worktree.
Chapter covers show sequence and session-only Opened state. Native reading pages
lead with the first approved bound image and retain full titles, body text,
metadata and localized fallback notices. The focused distance remains 1.5 world
units; Overview/History placement, held interaction and other-tile collapse remain.
The ring now accepts all 12 chapters allowed by the catalog.

Logical sessions retain opened chapter IDs and image/caption cursor identity.
Openings require completed accepted focus (including explicit Recenter settling an
opening); collapse intent and restored focus never add openings. Text reflow uses
source offsets independently of leading media. Passport/admission and paid-request
authority were not changed.

Arrival invitations show destination and available chapter context. Preflight has
a clearer task heading. Top and bottom utility surfaces are separate; the complete
top stack is bounded by scene height minus measured bottom utilities and has one
content-sized scroll owner. Help fences retained native actions without remounting
the camera or pausing tracking/expiry. The eligible unsupported reader uses the
same chapter hierarchy. EN/JA/KO copy and labeled development chapter samples are
included. No destination facts, production approvals or preview assets were added.
Editorial handoff and rollout gates are in [Destination Stories](ar-destination-stories.md).

Regression tests reproduced capacity, leading-media, dropped-media-cursor,
opening bookkeeping, Help fencing and short-scene stack failures before fixes.
Independent review also reproduced full-title overhead rejecting a previously valid
24,000-character body. Heading and body budgets are now separate, with memoized
pagination; the real-panel regression preserves the full heading and all 24,000
body characters. The reviewer verified both this fix and whole-stack scrolling,
and found no remaining material code concerns.

Final automated evidence:

- `npm run check` passed strict TypeScript, zero-warning ESLint and **1,284 tests
  across 117 files**.
- Focused geometry/gallery/session run passed 37 tests; chapter/gallery/arrival
  and real session-screen run passed 63; workflow/M1 run passed 61; final reader
  and pure layout run passed 25, including the full body-budget regression.
- `npm run export:android` passed: 3,001 modules, 36 assets and an 8.5 MB Hermes bundle. This is a JavaScript/asset export, not an APK build.
- `git diff --check` passed.

The source checkout's dependency tree was removed by an unrelated cleanup during
verification. Worktree-local `npm ci` restored dependencies from the existing
lockfile and ran the existing patch verifier; no manifest or lockfile changed.
An interrupted source-checkout baseline is not reported as passing.

`adb devices` reported no attached devices. No APK build, installation, emulator,
physical camera/GPS/tracking/held-hit test, screenshot, on-site calibration or
unsupported-hardware trial ran. Browser/component structure cannot establish
Android Yoga, native font/image fit, alpha compositing, touch pass-through or
large-font EN/JA/KO acceptance. The nine destinations still require approved
stories/media; ACLC draft/simulation provenance remains separate from production.


### Physical AR trial and reader-spacing corrections — 2026-11-01

The owner supplied ADB access to the Galaxy A53/Android 16. The existing
development APK (SHA-256
`ad5cc55cf6259bb4f93abd8ef9c0a702770aaa7a3045d850b8bc9d7de0403d0e`)
loaded `de5943b` through Metro after restoring a lost USB reverse mapping. No
build/reinstall, data reset, provider search, mock GPS or content publication was
performed. Native Overview/page 2 of 4 rendered with the new utility surfaces;
the owner confirmed readable text but rejected the persistent right content gap
and later reported controls against the bottom border. Returning to Explore
released the camera in the observed sequence. Full device configuration, native
observations and untested scenarios are in
[the device record](ar-destination-stories-device-testing.md).

Font-estimate changes alone did not pass the owner's retry. A temporary invisible
ten-M sample measured 0.43 world units at logical size 5, supporting the native
scale without establishing all font fit. The probe was removed before final
verification. The final correction preserves conservative, source-contiguous
page budgets but releases ordinary whitespace row boundaries to native WordWrap.
Explicit paragraphs and bounded long-token/CJK grapheme breaks remain hard,
avoiding pinned Viro's oversized-word overflow. Captions follow the same bounded
flow. The 1.08-wide reading box, font sizes and 1.5 focus distance are unchanged.

The bottom-control regression reproduced only 0.005 units of clearance. Shared
control height and derived row/content geometry now retain a 0.04 bottom inset,
0.04 row gap and 0.02 content gap. Tests cover this geometry and native paragraph
flow alongside source fidelity, long/wide glyphs, CJK, reading size, complete
metadata and session cursor restoration. Independent incremental review found no
material issue in the wrapper, flow, caption or geometry changes.

Final `npm run check` passed strict TypeScript, zero-warning lint and **1,291 tests
across 117 files**. `npm run export:android` passed **3,002 modules**, 36 assets and
an 8.5 MB Hermes bundle; `git diff --check` passed. This export is not an APK build.
The owner subsequently confirmed the final `09e950a` retry: “yes it works now”,
answering the check for natural content width and visible padding below
A−/A+/Close. These two spacing findings pass on the existing Galaxy A53/APK.
The full EN/JA/KO reading-size and large-system-text matrix, approved media,
complete held-control/lifecycle coverage, unsupported hardware and on-site GPS
remain separate acceptance work. This evidence update changes no application code.

## 2026-11-01 — brand artwork, original green UI retained

The owner's final correction retains the existing UI and native AR colors.
The final `global.css` is byte-identical to the previous theme after removing
three artwork-only logo tokens. Control, field, tab, text and native AR consumer
changes from the earlier full-palette rollout were reverted. New outlined
Welcome/sign-in/Explore logos, the restrained Journey motif, launcher layers,
favicon and navy splash remain. [Provenance and native limits](brand-kit-rollout.md).

Final corrected-source checks:

- `npm ci --no-audit --no-fund`: restored the lockfile; dependency patches verified.
- `npm run check -- -- --maxWorkers=2`: strict TypeScript, zero-warning ESLint,
  **1,272 tests /117 files** passed. Two workers bound local memory use.
- `npx expo install --check`: dependencies up to date.
- `npx expo-doctor`: **21/21** checks passed.
- `npm run check:android`: passed final config introspection, static/dynamic
  splash equality, icon-layer settings and PNG dimensions.
- `npm run export:android -- --max-workers 2`: final corrected-source
  Metro/Hermes Android export passed.
- `git diff --check`: passed.

Logo paths/transforms match the supplied outlined masters; the CSS compiler test
retains original green/foreground assertions and checks independent artwork
colors. Welcome/auth/Explore tests keep behavioral assertions, translations and
keyboard/scroll ownership. Source-image review covered proportional marks at
32/64, primary/horizontal lettering, circle/rounded launcher masks and a themed
mask illustration. The derived mask contains only white visible pixels with
transparent margins; these are source proofs, not Android launcher results.

A brief Galaxy A53/Android 16 development-client attempt preceded the owner's
palette correction; it does not establish final native acceptance. Account data,
onboarding, language, font scale and OS theme were preserved, and the app/test
connection was stopped. No paid Search/Walk action or APK build was performed.
Final EN/JA/KO normal/large-text, keyboard/loading/error/dock screenshots and
native logo readability remain pending. Launcher icons and cold-start splash
(including dark OS mode) require a separately approved rebuilt preview APK.

## 2026-11-02 — Seafoam Forest v2 branding

This revision supersedes the v1 artwork/launch colors in the 2026-11-01 entry.
The supplied v2 guide, PDF, token/contrast references and optional UI assets were
reviewed. The original green UI remains unchanged outside three artwork-only
CSS tokens: #42D5A5 seafoam, #174D38 forest (alias of stronger green) and #FCFBF7
inverse. A direct comparison against the starting commit confirmed every other
byte of `global.css` is unchanged. No screen semantics, map colors, native AR
colors, sensors, permissions, routes, provider contracts or dependencies changed.

Welcome uses the primary lockup, sign-in the horizontal lockup, and Explore a
compact decorative arch. Exact filled v2 Journey paths replace old abstract
scenery only inside the existing Welcome/auth hero; no extra patterns are added
to maps, camera, destination photography or utility pages. Shared SVG rendering
retains source proportions, outlined bold AR / regular gala, clear space and
accessible/decorative ownership. All five selected SVG masters match the supplied v2 content after normalizing
blank-line trailing whitespace; paths, colors and transforms remain exact. [Asset provenance and decisions](brand-kit-rollout.md).

The new logo/theme tests were observed failing against v1 colors and the old
stroked Journey interpretation before the update (six failures), then passing.
The five targeted screen/logo/theme files pass 44 tests, retaining behavior,
actual locale resources, keyboard/scroll ownership and explicit search intent.
Real CSS compilation independently checks emitted hook colors and contrast for
white/app-green, forest/seafoam and forest/ivory pairs.

Android introspection verifies static/dynamic splash equality, forest backgrounds,
light/dark splash assets and icon layer dimensions. The PNG pixel check first
reproduced the supplied adaptive foreground extending outside the central safe
circle (342.03 px radius against a 312.89 px limit on its 1024 px canvas). Uniform
10% centered padding retains exact geometry and colors; both final foreground
and monochrome layers have radius 308.80 px and matching bounds (276,296–749,731).
Every visible mask pixel is white with alpha, with transparent margins. The square
icon and background are opaque; splash and favicon retain supplied transparency.

[Source artwork proof](design/seafoam-forest/asset-proof.png) was visually inspected
for 32/64 dp marks/icons, 144/160 dp lockups, forest inverse artwork, Journey's
filled path and 10% treatment, launcher mask simulations and splash source. These
are source rasterizations, not Android Yoga/launcher/splash screenshots.

`adb devices -l` returned no connected devices during this revision. No APK build,
install, device setting/data change or paid provider action was performed. The
prior v1 phone review does not establish v2 acceptance. A separately approved
preview APK must still verify launcher/themed masks and cold-start splash in both
OS themes. The EN/JA/KO normal/large-text screen matrix, keyboard, loading/error,
collapsed/expanded dock and TalkBack checks remain device work. Native AR code
and appearance were untouched; live AR/GPS/Maps were not retested.

Final checks passed on the completed v2 source:

- `npm run check -- -- --maxWorkers=2`: strict TypeScript, zero-warning ESLint,
  **1,273 tests across 117 files**.
- `npm run check:android`: SDK/native configuration, static/dynamic launch assets,
  PNG sizes, adaptive safe-circle alpha and themed-mask checks.
- `npm run export:android -- --max-workers 2`: Android Metro/Hermes export.
- `npx expo install --check`: dependencies up to date; `npx expo-doctor`:
  **21/21 checks**.
- Geometry regeneration produced identical output; `git diff --check` passed.

The initial full check caught a missing explicit Node Buffer import in the
extended validation script; it was corrected before the passing run. A restricted
sandbox introspection attempt returned empty output; the same Android check
passed with normal host access. No package or lockfile changed.

An independent read-only review found no Critical or Important issue, independently
confirmed supplied source content, unchanged base CSS and matching icon alpha/safe areas,
and reiterated the native acceptance gaps above. Its note to supersede the prior
v1 validation entry is covered by this section. No native success is inferred.

### 2026-11-02 — connected-phone branding follow-up

After the owner connected ADB, captured ten native 1080×2400 PNGs and a short
720×1600 Explore recording on the Galaxy A53/Android 16 (density override 420,
original font 1.1, dark OS). Current JavaScript revision `92ff49e` ran through
Metro on the existing October 30 development APK. The new v2 arch/outlined
lockups and filled Journey motif were visually inspected on the phone.

Live Explore covers collapsed/expanded docks and 1.5 text; Welcome captures cover
EN/JA/KO at 1.1 and EN at 1.5; sign-in covers EN default, IME and local invalid
input at 1.1. Welcome/sign-in use actual native screen components in a temporary
isolated provider wrapper so the existing session/onboarding data remains intact.
Those previews do not establish normal route-guard or authentication-flow success.
Temporary code/context exports were removed and restored byte-for-byte.

Font scale was restored to 1.1; locale en-GB and dark OS were retained. The phone
was left on live Explore for owner review. No paid Places/routes request, sign-out,
storage reset, onboarding completion, native AR session or APK build was performed.
TypeScript and lint passed after source restoration. Native launch assets still
need a rebuilt preview APK; the remaining locale/large-text, TalkBack and native
acceptance matrix is recorded in the [device proof report](brand-device-proof-2026-11-02.md).
Raw captures/recording and their hashed manifest are retained locally under the
gitignored `.superpowers/reviews/2026-11-02-seafoam-forest/`, because they include
live map and personal keyboard/status content; the report links the review gallery.

### 2026-11-02 — owner-reviewed brand spacing adjustments

Centered the auth page's ARgala pill horizontally within the existing hero. Added
8 dp of left margin to Explore's decorative search-bar logo to balance the
trailing search icon. Removed the search surface's extra 4 dp top/bottom padding,
reducing its normal baseline from approximately 56 to 48 dp while retaining the
48 dp input minimum and content growth for larger text. Colors, logo sizing,
input behavior, search intent, navigation and sensor ownership are unchanged.

The owner verified all three adjustments on the connected phone and reported
that everything looked good. Further captures stopped at the owner's request;
the earlier screenshot gallery records the preceding revision. Temporary auth
preview wiring was fully removed. No APK build or dependency change was needed.

Final `npm run check -- -- --maxWorkers=2` passed strict TypeScript, zero-warning
ESLint and all 1,273 tests across 117 files. The targeted auth/map tests also
passed (26 tests). `git diff --check` passed. No style-only implementation-mirroring
tests were added; existing behavioral regressions remain intact.


## Seafoam Forest UI refresh — 2026-11-02

Implemented the approved ivory/forest/seafoam presentation across Explore,
Featured/Passport, curated preview, Place Details, Saved Places, Profile/Settings
and Directions. The owner's later instruction excludes AR design; original
AR panel/edge colors and all destination-ar source remain unchanged. No native
configuration, backend, provider-call authority or dependencies changed.

`npm run check` passed strict TypeScript, zero-warning ESLint and **1,310 tests
across 118 files**. Focused screen suites passed (95 tests), map/Directions suites
passed (155), final journal/catalog/theme regressions passed (58).
`npm run export:android` passed; this is not an APK build or physical provider
acceptance. Independent read-only review found no significant regressions.

Galaxy A53 SM-A536E / Android 16, installed APK1.0.0/code1, 1080×2400, density420
override and font1.1: inspected actual Explore, Featured, pilot preview, Profile
and Saved states via local Metro/ADB. Featured was also inspected at360×800
logical units/font1.5 with wrapping and scrolling; font/size restored. Captures
remain private in `/tmp/argala-seafoam-captures/`. Missing Details and expired
Directions have representative recovery captures. No Search, route computation,
save/remove, sync Retry or AR admission was submitted. Account lifecycle sync
may run under its existing contract. No APK built.

Loaded provider/native route states, native Japanese/Korean/TalkBack and full
permission/error/offline matrix remain unverified. There is no comparable
prechange screenshot baseline; historical audits are reference only. Rural
Google map regions still appear green on this renderer; exact mock map colors
are not established. Issues#39–#42 are unchanged by this visual task (baseline
already contains the#39 sheet-readiness correction). See the full
[screen mapping and evidence](design/seafoam-forest/IMPLEMENTATION.md).


## Cinematic AR handoff — 2026-11-02

Worktree `.worktrees/cinematic-ar`, branch `feat/cinematic-ar-stories`, baseline
`b794c96316b8dbb5a1cfcfa713bcfe7a2a1c4c81`. PR43 fixes39–42 and PR44 were confirmed
merged before implementation. [Detailed behavior/evidence](design/cinematic-ar/IMPLEMENTATION.md)
and [native video stop gate](design/cinematic-ar/VIDEO-FEASIBILITY.md).

Implemented editorial media readiness, per-destination/provenance cinematic
history, pure canonical deployment math, native Viro sequence and deterministic
settlement/recovery, interactive dimmed neighbors, image-led galleries/visual
stories, caption-offset restoration, independent saved audio toggles and a silent
until-reviewed event adapter. Both audio defaults ON were explicitly owner-chosen.
Independent review findings about storage Retry remount, native yaw normalization,
caption reflow and partial-save audio resets received focused regressions/fixes.
Reading-box overlap was rejected with a geometric regression; original native
body bounds are retained. D01–D09 remain pending, not falsely approved.

Verification actually run:

- `npm run check`: strict TypeScript, zero-warning ESLint, **1,371 tests /123 files**
  passed on final source. Focused regressions demonstrated the reported failures
  before the corresponding changes; Settings/onboarding/AR targeted suite passed.
- `npm run test:destination-content`: isolated PostgreSQL content contracts passed.
- `npm run check:native-patches`: passed with0 dependency bytes updated.
- `npm run check:android`: Android/SDK57 configuration passed.
- `npm run export:android -- --max-workers 2`: final8.5MB Hermes export passed,
  including the rasterized unchanged arch emblem. This is not an APK build.
- `git diff --check`: passed.

Galaxy A53 SM-A536E / Android 16, existing Oct30 development client,1080×2400 /
420dpi, unchanged font scale, USB Metro: actual Viro tracking-ready, ring/camera
rendering, held Overview focus and brief background/return were observed. Raw
captures stay private. First/return intro recordings were confounded by lazy
bundling and temporary fixture Fast Refresh, so exact timing/full sweep/emblem
visibility are **not accepted**. On-site admission and the full physical matrix
were not tested.

Video spike: original H.264/AAC test pattern rendered and advanced only on explicit
Play; finish callbacks and held controls occurred. Owner confirmed video but not
the first very quiet tone. Seeking/restart then produced repeated JavaScript error
screens: Viro3.0.3 Android `seekToTime` dereferences null `NativeModules.UIManager`
in this Fabric runtime. **Task7 stopped for owner decision.** The fixture is kept
only in ignored scratch; all temporary app imports/scope edits were restored with
SHA256 verification. Ordinary AR was restarted and rendered without that error;
AR was then exited. No player, dependency, APK or compatibility patch was shipped.

Still pending: exact native intro/recovery/focus acceptance, genuine approved rich
D01–D09 media and translations, native video compatibility/seek/audio/lifecycle,
reviewed EN/JA/KO voice/effects and audible settings behavior, TalkBack and release
thermal/sunlight/performance/on-site checks. The source implementation is reviewable;
the complete enhancement is not release accepted. No merge/deployment occurred.


### Image priority and Android completion fix — 2026-11-02

The owner deferred video and allowed labelled sample photos. A valid bundled JPEG
reproduced “image unavailable”: pinned Android VRTImage completes with a null
load-end payload after bitmap installation, whereas the application required
`success === true`. Completion without that field now succeeds; explicit false
and onError still fail. The focused native gallery offers fenced explicit Retry,
retains caption/credit through loading/error, and uses a45% taller photo region
within the original square frame and camera distance.

On the Galaxy A53 SM-A536E/Android 16 using the existing Oct30 development APK,
the corrected callback visibly rendered the ACLC Iriga sample in the focused
native panel. It is **not ACLC Ormoc**. The permanent development prototype now
includes that licensed photo and a generic landscape, with localized sample
warnings and attribution in `assets/development/ar-gallery/README.md`. Both
runtime development guards precede module evaluation; sample content grants no
verified destination or Passport authority. Final permanent-loader behavior is
covered by real session component tests; its complete physical gallery/language
matrix remains pending. Temporary fixture imports and diagnostic logging were
removed. No native module, video code, OS setting or APK was changed.

Verification: `npm run check` passed TypeScript, zero-warning lint and
**1,390 tests across125 files**. The image empty-event regression was demonstrated
failing before the fix; gated loader and route failure/retry tests were also red
before implementation. `npm run check:native-patches` passed (0 files updated).
An independent review found no important issue. Its simultaneous targeted run
hit an existing timing test timeout under memory pressure; the final complete
suite above passed after avoiding concurrent checks. Android export is recorded
in the cinematic implementation evidence. Video stays deferred and the existing
release-acceptance limitations still apply.


### Cinematic native presentation and audible preview — 2026-11-02

The owner redirected work from content/video to the AR experience. Native covers
now use authored rounded/translucent forest frames, seafoam corners and distinct
chapter emblems. The owner called the new UI “awesome”; initial held selection
failed against a0.01-opacity hidden quad. Replacing that quad with the actual
painted image as the sole high-accuracy hit surface restored opening, explicitly
confirmed by the owner. Reader frames/decorations still ignore hits. No short-tap
or native gesture patch is claimed.

Initial entrance feedback exposed covers leaving view too early. The revised
three-second path presents a separated forward cast, holds it briefly and sends
chapters to their original ring headings in staggered arcs. Return650ms and
reduced180ms stay. Native page feedback is140ms inside a stable frame, retaining
image instances; unchanged Help/tracking return does not replay it. A one-shot
220ms edge acknowledgement accompanies settlement/focus. The owner subsequently
responded “Looks good” and requested audio.

Original effects and three synthetic voice drafts are now bundled only for the
guarded development audition. Production manifest remains empty pending exact
script/recording/language approval. Galaxy A53 owner confirmed **“Heard the voice
and effects”** for startup/deployment. JA/KO pronunciation, every-cue loudness,
all native interruption cells and release performance remain pending. The existing
APK was used; no build, install, OS-volume change, provider action, merge or
deployment was performed. Full source/asset/review limits are in
`docs/design/cinematic-ar/IMPLEMENTATION.md` and `AUDIO-REVIEW.md`.

Visual stage full check passed **1,400 tests across125 files**, TypeScript and
zero-warning lint. Audio/edge focused suite passed **145 tests across5 files**.
RED→GREEN regressions cover active hit geometry, forward cast visibility,
page/edge replay, optional audio not blocking entry, late assets without camera
remount/startup speech, preview gates and stale native sound completion.
Final whole-change checks and export are recorded in implementation evidence.


Final audio/edge source verification: **1,413 tests across126 files**, strict
TypeScript and zero-warning lint passed via `VITEST_MAX_WORKERS=2 npm run check`.
Dependency patches verified with0 updates. Android export passed at8.6MB with the
development flag disabled; this is a JS/assets export, not an APK build. Preview
assets are statically included but runtime/provenance/model gates reject release
audition. `git diff --check` passed. Camera/app owners were released after the
English audible check. No release/localization approval is inferred from it.


### Native Japanese/Korean glyph correction — 2026-11-02

The owner reported missing-glyph boxes, rather than line-wrap errors. Pinned Viro
resolves its own Android system fonts; React Native's normal fallback did not
reach its text renderer. A shared native family list now appends `NotoSansCJK`
for every ring cover, reader and control, including the older square prototype.
The primary family and existing geometry remain unchanged. The Galaxy A53 has
`NotoSansCJK-Regular.ttc`; the installed Viro loader loaded its collection faces.
No new font package, native configuration or APK was required.

Regressions using actual locale resources failed before the fix and passed with
the explicit fallback across both native scene paths. Galaxy A53 SM-A536E,
Android 16, existing development APK installed2026-10-30,1080×2400,420dpi and
original1.1 font scale: Japanese cover `概要`, Japanese photo caption/reading
controls and Korean photo caption/reading controls rendered recognizable glyphs
without the reported boxes. Language changes were temporary in-memory previews;
English was restored without changing saved preferences. This verifies glyph
coverage, not editorial translation, pronunciation, all text sizes or TalkBack.

Private camera screenshots remain gitignored in
`.superpowers/reviews/2026-11-02-cjk-arrival/`. Combined source verification with
the arrival fixes passed strict TypeScript, zero-warning lint and **1,438 tests
across126 files** through `VITEST_MAX_WORKERS=2 npm run check`. Android JS/assets
export passed (8.6MB Hermes); neither operation is an APK build.


### Featured arrival and development simulation — 2026-11-02

The owner reported a nonresponsive simulation action and overly strict real
arrival requirements. Directions previously retired its admission source when a
failed/expired route preview disabled GPS, even though its simulation action was
still available. The source now retains its focused foreground lease and
publishes pending/no sample when GPS is disabled. Real entry remains unavailable
without fresh continuous GPS. Captured real/simulated actions are also fenced to
the committed foreground/selection scope, including the interval before passive
cleanup; delayed imports cannot reuse a later lease. Equivalent rerenders retain
their action identity.

Provisional arrival calibration changed from20m accuracy and three samples over
6s to **50m accuracy and two samples over3s**. Eligibility compares reported
distance directly to the destination's unchanged radius, rather than subtracting
accuracy from the usable radius.10s freshness, continuous-watcher health,
implausible-jump guards and selected-entry checks immediately before first mount
and first tracking-ready remain. Existing established-session recovery is
unchanged. These thresholds still require outdoor boundary/accuracy measurement;
this test did not simulate real GPS or claim a verified on-site visit.

RED→GREEN regressions cover disabled-preview simulation, stale callbacks during
commit/blur/selection, stable equivalent rerenders and final-mount rejection just
outside the unchanged radius. Screen coverage checks Explore's simulated route
transfer and excludes borrowing the pilot draft for D01–D09.

Physical Galaxy A53 retest used Catalog → ACLC pilot → Explore's explicit
`Simulate arrival · development only` button. It opened the selected-destination
AR preflight with Start/Preview controls and the simulated-arrival disclaimer.
An earlier snapshot was taken before the navigation transition finished; the
repeat check waited for the resulting screen. Simulation grants no Passport
credit. Directions' failed-preview branch was verified by its screen regression,
not a paid route request on the phone. English was restored and the app was
backgrounded to release its camera/location owners after testing (battery16%).

Combined final checks: `VITEST_MAX_WORKERS=2 npm run check` passed strict
TypeScript, zero-warning lint and **1,438 tests across126 files**;
`npm run check:native-patches` passed with0 updates; Android JS/assets export
passed (8.6MB Hermes); `git diff --check` passed. Read-only review found no
remaining concrete correctness issue in the changed paths. No APK build, native
dependency/configuration change, paid Places/details/routes action, merge or
deployment occurred. Camera screenshots, UI dumps and verification logs are gitignored in
`.superpowers/reviews/2026-11-02-cjk-arrival/`.


### Cinematic branch capture and demonstration evidence — 2026-11-05

Galaxy A53 SM-A536E / Android 16, the existing2026-10-30 development APK, current
cinematic JavaScript at `cb04595`,1080×2400,420dpi and original1.1 font scale.
Captured **41 unretouched screenshots and four silent native screen recordings**
covering the UI changes since2026-10-31: Explore before/after explicit search,
selected places, Featured/Passport, Destination Preview, Profile/audio/radius,
sticky Save/Undo, Saved Places, explicit loaded Details and expired reuse recovery,
walking-route preview/expanded Journey/warnings, Welcome EN/JA/KO and authentication.
These are physical app captures; none are the supplied design references.

Native AR coverage includes selected-destination simulated entry, the cinematic
gallery entrance, holographic covers, held chapter opening, image/caption/control
rendering, Help and Japanese/Korean glyphs. An owner-assisted backward movement
produced a complete reading-panel retake. The four retained MP4s passed metadata
inspection and full video decode; all PNGs passed integrity/dimension checks and
the local gallery links/archive passed verification. Recordings have no audio
track, so they do not provide additional voice/loudness acceptance. Real on-site
arrival, outdoor calibration and production media/translation approval remain
pending. Launcher/native splash were excluded because the installed binary
predates those assets; no APK build or installation occurred.

The temporary audio draft was undone. English,500m radius, both enabled audio
settings and completed onboarding were verified restored. Authentication captures
used owner-approved sign-out; the owner then entered credentials privately and
sign-in succeeded. Filled credential fields were neither read nor captured.
Existing bookmarks were retained. Camera/location ownership was released for the
final catalog screen; Metro remained available for the owner.

The gallery, originals, verification metadata and100MB archive remain local and
gitignored under `.superpowers/reviews/2026-11-05-ui-capture/` and its sibling ZIP.
They contain real account identity, map context and the owner-selected camera
scene, so this source PR does not publish the capture files.


### PR45 SDK57 compatibility follow-up — 2026-11-05

The first [PR validation run](https://github.com/mjfelecio/ARgala/actions/runs/42041662243)
passed application and Edge checks, then failed the online Expo compatibility
check. Newly published SDK57 metadata recommended ten patch updates: Expo57.0.32,
Constants57.0.23, Dev Client57.0.21, Location57.0.23, Media Library57.0.6,
Notifications57.0.25, Router57.0.30, Sharing57.0.25, Splash Screen57.0.11 and
Task Manager57.0.22. These remain within the existing SDK57 line; compatibility
validation stays enabled without offline-mode or package exclusions.

Before retargeting the Router patch, the new tarball's pristine
`build/fork/useLinking.native.js` was compared with the previous pristine source
reconstructed from the checked patch. Both SHA256 values were
`0fbfda707ec97b73bd6cc2305aab6db4c327cf92c9e526dd0c40d59a0d909546`.
The exact-version manifest now targets57.0.30 with unchanged transformations;
source/version mismatch still fails installation. Camera and Maps patch versions
are unchanged. Native APK/UAT for these package patches requires a future rebuilt
APK; no APK build/install was authorized or performed for this merge follow-up,
and earlier phone captures retain their explicitly recorded pre-update runtime.

Post-update local verification passed: `VITEST_MAX_WORKERS=2 npm run check`
(TypeScript, zero-warning lint,1,438 tests/126 files), online
`CI=1 npx expo install --check`, Expo Doctor21/21, Android configuration,
zero-update native patch verification and Android export (8.6MB Hermes).
Independent follow-up review confirmed the lockfile, unchanged patch
transformations and preserved fail-closed version/source guards.


### Native AR tap-on-release candidate — 2026-11-08

The owner approved replacing the temporary finger-pad hold/release workaround
with ordinary tap-on-release, batching the native correction with the already
merged SDK57 maintenance updates. Viro remains pinned at3.0.3. The original
packaged listener was exercised with Android API36 MotionEvents in Robolectric:
stationary release at50ms produced no renderer events, and ordinary repeated
taps/jitter, cancellation and duplicate-release cases reproduced failures.
These tests load the actual resolved AAR listener and mock only the renderer/JNI
boundary; they do not exercise native C++ hit routing or a phone.

The reviewed Java replacement uses Android GestureDetector.onSingleTapUp with
long-press and double-tap recognition disabled, preserves existing native
gesture routing, and fences duplicate/canceled/pointer-change fallback. Existing
JavaScript completed-click ownership, visible hit geometry and current-state
interaction guards remain. EN/JA/KO square, cover, ring and cinematic guidance
now uses taps. This guidance belongs with the patched native runtime.

The existing patch runner verifies package/AAR identity before installing a
text-only Gradle hook. Gradle verifies the original listener class, compiles
Java17 bytecode, and publishes a generated renderer AAR through the existing
default artifact with task dependencies. Archive comparison proves every other
class, resource and native-library entry is byte-identical. No generated Android
source or modified binary AAR is committed. See
[patch details and acceptance checklist](../patches/viro-touch/README.md).

Verification observed in this worktree:

- `VITEST_MAX_WORKERS=2 npm run check`: strict TypeScript, zero-warning lint,
  **1,440 tests/126 files passed**. Actual EN/JA/KO guidance tests were observed
  failing before the copy changes; checksum installer regression also failed
  before its fix. Baseline main passed1,438 tests before implementation.
- `npm run test:viro-touch`: **13 tests passed** (12 native gesture cases and
  one archive comparison). Covers stationary10/49/50/51/100/200/500/700ms, jitter,
  legacy MOVE dispatch, rapid taps, cancel/new gesture, pointer/scale/rotation
  fallback guards, destroy, interception and duplicate UP.
- Temporary Gradle fixtures reject changed versions, AARs and class-check
  metadata, including reused configuration-cache entries and already-extracted
  outputs. A stale-metadata acceptance regression was observed failing, then
  corrected with explicit file-content providers and a class-hash task input.
  Configuration-cache reuse with forced extract/compile/repackage also passed.
- Repeated postinstall and `npm run check:native-patches` passed with zero updates.
  Online `CI=1 npx expo install --check` passed; Expo Doctor **21/21**;
  `npm run check:android` passed; Android export produced an **8.6MB Hermes**
  bundle. The final native test script passed targeted zero-warning lint;
  `git diff --check` passed.
- One fresh-context read-only review found no blockers and independently ran
  native patch verification and diff checking. The later configuration-cache
  guard regression was fixed and verified locally after that review.

These implementation checks preceded the separately approved APK build recorded
below. Galaxy A53 short-tap reliability remains pending physical acceptance in
the [session checklist](aclc-ar-session-device-testing.md). No real GPS, provider,
new content, video or native performance result is claimed by these checks.


### Approved tap-fix development APK — 2026-11-08

The owner explicitly approved this one build with “proceed” after reviewing the
prepared tap fix and completed source checks. Only one build was submitted.

- [EAS build](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/0a665a49-e6f9-4698-8d81-dec0b31faa03): **FINISHED**, completed
  `2026-11-08T09:31:55.124Z` (17:31:55 Asia/Manila).
- Source: `900116a38a24f74d87826e04438b94ab7a8d82f3` on `fix/ar-panel-taps`.
  EAS CLI27.5.0; Android `development` profile, internal APK, existing remote
  keystore reused with `--freeze-credentials`. Includes the native tap fix and
  already-merged SDK57 maintenance patches (Expo57.0.32 / Router57.0.30).
- Cloud install applied five dependency-file patches; subsequent verification
  reported zero updates. Cloud Expo Doctor passed21/21. Actual Gradle
  extract/compile/repackage tasks for the replacement Viro renderer ran, followed
  by **BUILD SUCCESSFUL in14m12s** and `:app:assembleDebug`.
- [Download APK](https://expo.dev/artifacts/eas/0katb4Q7NwGpFEGeG7riitfl4YgAwWjxT-hwUFZ6wtM.apk): **309,649,208 bytes**
  (about295MiB). Authenticated EAS download succeeded; a retained local copy is at
  `/home/kirbysmashyeet/.cache/argala/builds/0a665a49-e6f9-4698-8d81-dec0b31faa03/argala-development.apk`.
- APK SHA-256: `1a261cd4b63a2029d9f1b47eee9121ddd34d1f66fb82da82ca8e9b2ebe3bceac`.
- DEX inspection located exactly one `ViroTouchGestureListener` definition in
  `classes2.dex`, including the new tap detector, gesture/dispatch ownership
  fields, `onSingleTapUp`, `onDown` and cancellation/retirement methods. The
  retained older M1 APK was a negative control and lacks these members. ARM64
  Viro renderer/ARCore libraries are present in the new APK.
- Android AAPT2 final-manifest inspection passed: package
  `com.mjfelecio.argala`, versionCode1, minimum24 / target36, debuggable development
  build, optional camera/AR-camera features and ARCore metadata, nonempty native
  Maps key metadata (value not recorded), camera and foreground location permissions
  declared, opt-in background-location capability present. `RECORD_AUDIO`,
  `FOREGROUND_SERVICE_LOCATION` and broad media-read permissions are absent.
- The development server was started from this worktree with
  `EXPO_PUBLIC_VIRO_SPIKE=1`, dev-client/LAN mode on8081; its status endpoint
  returned `packager-status:running`.

At build completion no device was connected, so installation/physical checks
were initially deferred. The subsequent owner-authorized device session is
recorded below. Private build logs and inspection reports remain gitignored
under `.superpowers/builds/ar-panel-taps/`.


### A53 tap-fix installation and physical session — 2026-11-08

The owner reconnected ADB and explicitly confirmed the phone was upright and
ready. Device: Galaxy A53 SM-A536E, Android 16, USB-connected, unlocked and charging;
battery38% at installation. The previous installed APK (last updated2026-10-30)
was retained privately before updating, with SHA-256
`ad5cc55cf6259bb4f93abd8ef9c0a702770aaa7a3045d850b8bc9d7de0403d0e`.

- The host's ADB28.0.2 streamed install stopped with no Android failure detail,
  leaving the old package unchanged. `adb install --no-streaming -r` then returned
  **Success**. On-device `base.apk` SHA-256 exactly matches the approved artifact
  `1a261cd4b63a2029d9f1b47eee9121ddd34d1f66fb82da82ca8e9b2ebe3bceac`.
  No uninstall or data clear was performed.
- Signed-in Profile, English and the saved500m radius remained present. Opened
  the existing development ring through Profile, with SDK57 development-launch
  suppression flags and USB reverse8081. Real ARCore camera/tracking established
  and the native Overview cover displayed the new tap guidance.
- The owner explicitly answered **“Yes, one quick tap opens it”**, then reported
  that the other reader controls were **equally accurate**. These are actual
  finger-interaction observations, distinct from synthetic ADB tap checks.
- Help remained over the real camera; a tap on the exposed cover while Help was
  open did not open a reader after dismissing Help. Home removed ARgala from the
  active CameraService client section. Foreground return restored the real camera,
  ring and session-only Opened marker. No native restart/error screen was seen.
- Japanese and Korean were selected and explicitly saved through Profile. Each
  locale started native AR and displayed actual CJK cover, caption and control
  glyphs without the former missing-character symbols. A synthetic quick Next
  tap in Japanese advanced the native reader from1/7 to2/7 once. The current
  framing cropped the sides of the large reader; this is glyph/interaction
  evidence, not full-panel framing acceptance. English was explicitly saved
  again, with the saved500m radius still visible.
- The app PID remained25413 through these checks; the filtered process log had
  no fatal-exception/signal markers. No general crash-rate, FPS, outdoor GPS,
  paid Google request, real-destination admission or release-performance claim
  follows from this development session.

In response to the20-cycle open/close prompt, the owner reported **no misses or
double actions**, but clarified that a noticeable delay occurs **before the
response starts**, rather than only while the animation finishes. The functional
tap gate is accepted; this is not a latency/performance pass.

Additional synthetic device input exercised DOWN → MOVE → CANCEL and a short
swipe: neither opened the closed cover, and a subsequent normal synthetic tap
reopened the reader. Physical multitouch and forced tracking-loss checks remain
unverified; the automated native regressions cover those recognizer branches.

Latency follow-up: source inspection found no added timer in the normal
tap-on-release callback. Existing open/close motion is280ms and page feedback
is140ms. Those intentional durations do not establish the cause of a reported
pre-response delay. A short private screen trace was captured with a temporary
touch marker (restored to0 afterward); attempted Runtime inspection did not
return command results. The session did not reliably isolate native dispatch
from JS/rendering time, and the trace is not a release latency/FPS benchmark.
Do not dismiss the observed lag as development overhead without further profiling.
No latency-related production code or further APK build was introduced.

The app was backgrounded after the checks to release the camera. Camera captures,
the timing trace, sanitized UI dumps and the previous APK remain private and
gitignored under `.superpowers/builds/ar-panel-taps/device/`.

### Featured destination research previews — 2026-11-09

The existing development-only AR entry now offers nine explicitly labeled
research previews. These have development provenance, do not use destination GPS
admission or confer Passport authority, and are unavailable without both Viro
development guards. English draft copy falls back for JA/KO. Lake Danao includes
one sourced development photograph; the other chapters are presently text-led.
The catalog, routing entrances and production approval records remain unchanged.
See [research leads](featured-research-preview.md) and [Lake Danao draft](lake-danao-ar-research-draft.md).

Automated checks exercise real locale fallback and selecting/exiting a preview
through the real session with native boundaries mocked. They do not establish
physical-device camera, touch, native image rendering, translated glyphs, on-site
location, or the current accuracy of research claims. No APK was built.

Verification: `npm run check` passed typecheck, lint and 1,442 tests across
127 files; `npm run export:android` passed and included the preview JPEG. Export
is not a native build. `adb devices` reported no connected device.

On 2026-11-11, the D05 development research preview was updated to describe
Sal’s Pineapple Plantation as a probable match for the owner's diversion-road
field. The source and plus-code lead are recorded in the research notes; no
coordinate, entrance, real admission or catalog approval was changed.

### Featured preview media and draft translations — 2026-11-11

The guarded development selector now displays sourced test photographs in all nine
destination overviews. All nine story sets
have draft Japanese and Korean resources. Lake Danao's photo overview uses those
resources as well. No destination location, entry permission or approval is
asserted. Photo provenance and limitations are in [research notes](featured-research-preview.md).
The new resource tests exercise all story locales with fallback disabled and the
native reader's photo-overview content mapping with image modules mocked. Native
photo loading, CJK glyphs, touch, tracking and on-site location remain unverified.

Verification on 2026-11-11: `npm run check` passed typecheck, lint and 1,445
tests across 128 files. `npm run export:android` passed and listed all nine
research image files; this is not an APK build. Galaxy A53 SM-A536E / Android 16
was authorized over USB, with the existing debuggable build (last updated
2026-11-08) and Metro over USB reverse. The current development JS bundle loaded,
but the app stayed on its startup Loading screen; neither the selector nor a
native AR scene was reached. A temporary diagnostic, removed after the check,
reported guest enabled, auth restoration pending and onboarding still loading.
A clean process restart reproduced the Loading screen after USB reverse was
restored. Phone data was not cleared and no credentials or coordinates were logged.
The root cause of the pending auth restore was not established. No device image,
touch, tracking, CJK or GPS acceptance is claimed; no APK was built.

### Focused AR panel comfort — 2026-11-11

The owner reported the expanded hologram was too close on the Galaxy A53.
Focused ring distance was changed from 1.5 to 2.25 Viro units; focus orientation,
recenter, tracking and control geometry remain unchanged. Targeted geometry and
scene tests cover focused selection, same-frame tracking recovery, recenter and
logical restoration. `npm run check` passed typecheck, lint and 1,445 tests
across 128 files. Before this change, the device displayed the Lake Danao camera
and focused panel. After the change, a device attempt returned an AR startup
Retry state, so the new distance and readability were not physically accepted.
No APK was built.

Follow-up on the same Galaxy A53: the development preview reached native camera
tracking, an ADB tap opened Lake Danao’s overview, and the photograph rendered
at the 2.25-unit focus setting. The focused panel was still partly outside the
left edge at the phone’s observed tilted orientation. This single observation
does not establish comfort, stable framing or physical short-tap reliability.
## Google sign-in implementation — 2026-11-13

The app now offers Google OAuth and local guest entry instead of email/password
forms. Supabase uses PKCE; the active Android browser result is checked before
exchanging its authorization code. Router strips callback parameters from its
navigation path. Cancellation, malformed callbacks, duplicate submission,
localized failures, guest entry and session restoration have mocked-boundary
coverage. An older APK without ExpoWebBrowser shows localized update guidance.

The Supabase provider, Google consent screen, redirect allow list and hosted
email-provider cutover were not changed or verified. Existing restored sessions
are not forcibly revoked. A cold-start callback after Android terminates the
app is not completed: the user must explicitly retry. Browser routing, Google
branding, Android interaction, account switching, guest merge with a real
Google account and authenticated services remain device/hosted acceptance work.
No APK build or installation was performed for this change.

Checks: `npm run check` passed typecheck, zero-warning lint and 1,457 tests
across 129 files; `npx expo install --check`, `npx expo-doctor` (21/21),
`npm run check:android`, `npm run export:android -- --max-workers 2` and
`git diff --check` passed. These checks do not establish a live OAuth flow.


## 2026-11-14 — College presentation Classic content

Work isolated on `feat/presentation-spatial-exhibit` in the managed `254a/ARgala` worktree. Source baseline `56e5717`; existing SDK/authentication changes were copied solely for workspace compatibility and remain separate from the content commit. No dependency/native configuration change, APK build, install or publication was performed for this task.

Integrated the owner-supplied 2026-11-13 package: nine catalog entries, 20 stable chapters, 53 byte-verified bundled photographs, all EN/JA/KO stories, summaries, complete photo metadata and visitor guidance. Catalog/map/detail display names use supplied translations; captured route targets retain the selected language. Independently referenced landmark centers and practical entrances remain separate. Guide requirements are retained for D02/D03/D07; D02 retains approximately one hour. Catalog coordinates grant no AR activation, provider association or Passport authority. Source metadata does not claim redistribution clearance. ACLC is unchanged.

Evidence: baseline `npm run check` passed TypeScript, zero-warning lint and 1,457 tests / 129 files. Final Classic `npm run check` passed TypeScript, zero-warning lint and **1,467 tests / 130 files**. New tests hash all 53 real assets, compare chapter/media/locale bindings, exercise actual visitor screens without provider work, and retain every paragraph/caption/full credit through all three locales and reading sizes. Reminder regressions verify missing canonical coordinates reject and forged caller coordinates never override bundled points. `npm run test:destination-content` passed the isolated PostgreSQL privilege/manifest checks. `npm run export:android` passed with 111 bundled assets; it is not an APK build. Independent scoped code review found no blocking issues; its localized Directions handoff observation was corrected with a failing-then-passing routing regression.

No device is attached (`adb devices -l` empty). Existing development client identity, physical taps, CJK glyph appearance, offline device loading, tracking/recovery, capture and performance remain unverified. Classic is content-complete and automated checks pass; physical presentation acceptance is pending. Follow-ups remain in `docs/content/presentation-2026-11-13/FOLLOW-UP.md`. Presentation cutoff awaits the client's deadline.


## 2026-11-14 — D01 Exhibit first review slice (offline)

Classic remains the default, content-complete fallback at `9960138`. The guarded presentation selector now offers Classic or a D01-only Exhibit. Exhibit code loads with a bounded 20-second owner before permission/native startup. Timeout, Retry, focus/background loss, unmount and principal replacement retire late results; failure keeps explicit Classic recovery. No real geographic admission, release entry or Passport entitlement is added.

D01 uses three faceted forward chapter panels (0°, +24°, -24°) at the existing two-unit radius, supplied chapter-specific photo covers, a text-led middle chapter, layered noninteractive frame decoration, native entrance/focus animation and short successfully-loaded image reveals. Focus remains at 2.25 units. Shared pure/controller/render services are instantiated per scene: controllers, transition tokens, refs, timers and callbacks are per mount, presentation is fixed at mount, and every native animation uses a separate Exhibit namespace. Classic retains its default geometry and names. Reduced motion settles directly; reduced effects preserve the mounted photo, controls and focused transform. Existing session, capture, Help, tracking and reading owners remain in use. ACLC is unchanged.

Final `npm run check` passed strict TypeScript, zero-warning lint and **1,478 tests across 132 files**. Targeted RED→GREEN tests cover arc geometry, Classic isolation from retired Exhibit callbacks, native image completion and reduced motion/effects, guard-before-module-evaluation, bounded loader timeout/late results, explicit recovery, language changes, focus/principal retirement and the actual Exhibit host through shared session/capture services. Independent scoped review found no critical or important findings and confirmed mutable-state separation. `EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android` passed (8.7MB Hermes, 111 assets); all 53 original photograph SHA-256 byte signatures were independently found in the exported assets. The earlier isolated content SQL check remains passed; no backend code changed afterward. `git diff --check` passed.

The offline `docs/design/presentation-exhibit/D01-REVIEW.html` illustration uses the real D01 story/media bindings and is explicitly labeled **browser illustration, not Android/Viro evidence**. Headless Chrome UI smoke checked 9 locale/chapter combinations, 21 localized photo views, image resolution, photo navigation and Close. Wide English, Japanese reader and narrow Korean renders were inspected; the wide capture is committed beside the illustration. Browser flowing text does not emulate native pagination or CJK rendering.

The owner explicitly chose to continue offline. No phone is connected; the installed compatible development client/APK identity, physical taps, native alpha/hit behavior, CJK glyph appearance, offline client delivery, tracking/recovery/capture and native frame pacing/memory remain unverified. No APK build/install, native/dependency upgrade, push or merge was performed. Atmospheric particles, deeper polish and rollout to the other eight destinations are intentionally pending owner feedback on this first slice and Galaxy A53 acceptance. Presentation cutoff awaits Jelzon's deadline; reserve final testing/packaging/recovery and deliver Classic if Exhibit is not accepted. See the prototype review README for the device matrix.

## Presentation AR device corrections and sample gallery — 2026-11-14

This connected-device pass supersedes the earlier offline-only status above.
Galaxy A53 SM-A536E / Android 16, 1080×2400, override 420 dpi, system font scale
1.1, dark OS. Existing development APK SHA-256
`1a261cd4b63a2029d9f1b47eee9121ddd34d1f66fb82da82ca8e9b2ebe3bceac`
matches the previously accepted native tap-patched client. Source `6983671` plus
these JavaScript corrections ran over USB Metro. No APK build/install or native
upgrade occurred. Battery began at 15%; the owner explicitly requested continued
testing at low charge (3% at the end).

The owner reported expanded Exhibit panels overlapping. Exhibit now removes all
chapter-cover geometry through opening, focused reading and closing, restores
the arc after Close completes, and rejects callbacks from retired covers. Classic
keeps its existing visible-neighbor behavior. An inner decorative rule crossing
Exhibit titles is suppressed. Focus stays at 2.25 units. Capture feedback now
occupies a full-width sibling below the shared Recenter/Capture row, retaining
announcements and bounded scrolling without squeezing one button's column.

Observed on this phone:

- Classic D01: tracking-ready, supplied photo/caption/creator/license/year, Next
  1/13→2/13, Close to cover and Exit releasing CameraService.
- Exhibit D01: supplied photo covers and arc, isolated expanded reader, Close
  restoring the arc, and brief Home/app recovery restoring the focused photo at
  1/13. Background released the camera. The owner separately reported reliable
  physical quick taps on panels/Next/Close; visual direction is not accepted yet.
- Capture: actual processing and failure layouts inspected. The initial failure
  was before native dispatch: Metro could not resolve the lazy file-service
  import through an external dependency symlink. Making the same dependencies
  local to the worktree resolved it without changing application capture code.
  Real preview then opened; Discard returned to the arc and emptied the cache.
  Save/Share were not invoked in this pass.
- Languages: actual Japanese D01 cover/body/caption/credit/control glyphs and
  Korean cover/caption/control glyphs rendered. Japanese overview traversed
  through 11/12 with all five photos visible in inspected samples. Korean
  synthetic Next/Close taps during the short recording did not advance the
  reader, so that clip documents opening only. English was explicitly saved
  back; the existing 500 m activation preference and other settings were kept.
- Classic D08: first entrance completed; all eight overview pages were traversed
  using 100 ms synthetic taps, with all three photographs (including the 8 MB
  first photo), captions and credit pages observed. Close restored its cover.
  This is not the full two-chapter/six-photo D08 matrix.

Exhibit covers also displayed with phone Wi-Fi/data off and USB Metro connected.
This establishes WAN-offline development-client loading, not standalone APK
operation. Original Wi-Fi on/data off was restored. Native frame pacing was not
measured; isolated memory snapshots do not establish a performance or leak result.
The full nine-destination/20-chapter/53-photo native matrix, all locale/reading-size
combinations, TalkBack, short/large-text conditions, controlled tracking and
transition interruptions, real GPS/routes and owner visual acceptance remain open.

Final `npm run check` passed strict TypeScript, zero-warning lint and **1,484 tests
across 132 files**. Focused regressions demonstrated the reported failures before
fixes; independent reviews found no critical/important issues. Android export
passed: 8.7 MB Hermes `index-03d2c413d259192f92db272c47f3a6e6.hbc`, 111 assets,
and all 53 original photo SHA-256 signatures verified. `git diff --check` passed.

Owner-requested navigation samples are retained outside Git at
`~/Pictures/ARgala-progress/2026-11-14/`: six screenshots, one 12.5-second clip and
a captioned index. Account/location screens and raw troubleshooting captures are
excluded from that gallery. The navigation-only, minimal-capture rule is committed
in AGENTS.md and copied to the owner's main checkout. Other preexisting SDK/auth
changes remain separate. No push/merge or external publication occurred. Exhibit
rollout remains limited to D01 pending the agreed review gate; the presentation
cutoff still awaits Jelzon's deadline.

### Classic destination-entry smoke completion — 2026-11-14

With runtime corrections committed at `6ce3f25`, all nine Classic presentation
entries reached live native AR. Each first chapter was opened using a 100 ms
synthetic ADB tap, and its supplied first photograph/caption was inspected:

| Destination | Observed first photograph |
| --- | --- |
| D01 Lake Danao | Paddleboarder beneath wooded hills |
| D02 Lake Kasudsuran | Overhead view of the wooded lake |
| D03 Lake Janagdan | Blue-green lake within steep green slopes |
| D04 Mangrove Eco-Park | Blue walkway across water toward mangroves |
| D05 Sal’s Pineapple Plantation | Visitors beside the pineapple sculpture |
| D06 Leyte Golf | Golf green beneath broad trees and long shadows |
| D07 Alto Peak | Clouds above layered forested ridges |
| D08 Heaven’s Peak | Decorative arch and flower-lined garden path |
| D09 Sabin Resort Hotel | Arched bridge across the curved pool |

An initial fixed-delay automation pass sent the next selection before the
returning selector settled; those captures are inconclusive. D03 and D05 were
repeated with each screen verified before its next action. They passed. This
is not evidence of an application admission or native tracking failure.

This completes destination-entry/first-photo coverage only. It does not complete
all 20 chapter openings, every page of all 53 photographs, every language/reading
size or on-site admission. Existing full-check/export results above still apply:
no product code changed during this additional pass. The camera was released on
final Exit, and English, font scale 1.1 and original network settings were kept.
The curated gallery remains six screenshots and one short clip; additional raw
navigation evidence is separate. No further APK build, install or publication.


### Danao destination stage and photo gallery — offline checkpoint, 2026-11-14

The owner confirmed the November 21 presentation deadline, reported a successful
complete Classic device sweep, and accepted the corrected original Exhibit. That
is owner-reported acceptance, separate from the earlier agent entry/photo smoke
observations. The owner approved a stronger gallery-first browser concept.
Classic is frozen as the presentation fallback; target Nov19 visual completion
and reserve Nov20 for stabilization. Other destination stages remain gated on
acceptance of the new native D01 version.

Implemented D01 only: a prominent gallery entrance, three compact optional story
stations, six symbolic ridge/ripple contours, and finite native entrance reveals.
The entrance image fills its wide frame; the focused viewer aspect-fits complete
originals. All seven Danao photos are directly browsable without story pages.
Previous/Next changes photos; independent metadata controls retain complete
localized captions/credits. No autoplay or wrap. The flat reader remains at 2.25
units with its original footprint and parent-owned reading preference. The first
native version omits the browser thumbnail strip for space/targets.

The gallery is a separate geometric focus target and whitelisted session-only
cursor, never a fake chapter or opening/Passport producer. All stage geometry
retires during opening/focus/Close. Accepted Close synchronously records collapsed
intent before background can retire React state; recovery restores the same photo
only after this frame's pose. Shared service/transition code retains per-mount
controllers, callbacks and animation state. Added controller-phase/token checks
also prevent queued Classic page/size commands from mutating state after Close
is accepted but before its React commit. Both reported race patterns were
reproduced RED then passed GREEN. Help also retires ornaments during intro;
reduced motion/effects retain content and controls.

Verification on the completed offline source:

- Final `npm run check`: strict TypeScript, zero-warning lint, **1,506 tests across
  134 files passed**. This includes real-scene, installed-focus-hook screen and
  session/image regressions, actual EN/JA/KO resources, all seven Danao gallery
  photos/complete credits, independent photo/metadata paging, reading reflow,
  chapter denominator/opening separation, Help/tracking completion, immediate
  Close/background, new-pose restoration, capture-owner stability and retired
  gallery completion versus a new Classic frame.
- Independent review: no Critical/Important/Minor code findings. Its targeted
  review run passed 182 tests; the subsequent entrance/full-viewer check passed 77.
- Final `EXPO_PUBLIC_VIRO_SPIKE=1 npm run export:android` passed: 111 assets,
  8,762,943-byte Hermes bundle
  `index-696e01cacc17345bfe5653877905d05b.hbc`. All 53 original bundled-photo SHA-256
  values are unchanged and present in the final output. No dependency/native
  configuration change is part of this AR patch. Existing unrelated SDK/auth
  working-tree changes remain excluded from these commits.
- Scoped and complete `git diff --check` passed. The approved browser illustration
  is archived at `docs/design/presentation-exhibit/D01-STAGE-REVIEW.html`, explicitly
  labelled as a design illustration rather than an Android screenshot.

**Physical verification remains pending.** No ADB/phone connection was made: the
owner is charging the A53 and will notify availability. No new native screenshots
or recordings were created, and the existing minimal progress gallery remains
unchanged. New-stage alpha/crop appearance, physical taps, CJK/large-text fit,
tracking/background recovery, Capture/Discard and native performance require the
D01 A53 acceptance pass before extending to D02–D09. Native FPS is not inferred
from the scheduling policy or tests. No APK build/install, OTA publication,
provider/GPS field test, Passport claim, Save or Share was performed.

## Danao gallery-first device stability follow-up — 2026-11-14

Owner-reported full Classic device sweep passed; the gallery-first Danao stage
remains a separate acceptance gate. Existing SM-A536E/Android16 development APK,
1080×2400, density420, fontscale1.1, dark OS, USB Metro from worktree254a; no new
APK build/install. Native stage, gallery/photos, independent caption controls,
optional chapters and isolated readers rendered. The gallery-only toolbar was
narrowed to its reader footprint after native Close edge cropping; all controls
are now visible in the updated sample.

Owner reported shake/flash on both gallery/story transitions. Danao disables
late photo/page movement while preserving native entrance/focus/Close. Installed
Viro bytecode installs the image before emitting its null completion event; the
old reveal could reposition that already-visible bitmap. Owner subsequently
confirmed the image seemed fixed. Frame-image memoization preserves unchanged
border props without suppressing real size/texture/hit changes.

The remaining story-border pulse was recorded on chapter3 page6↔7. A memo-only
focus-glint experiment did not resolve it and was removed. Danao now omits that
extra overlay; Classic and the archived Exhibit retain their defaults. The same
controlled 14-second test completed6→7→6→7 with the fixed top-border cyan mask
remaining1738–1836 pixels over203 frames (prior spike5441); gallery7→6→5 ranged
1453–1594. Sampled original video frames confirm image/text changes. This supports
the targeted fix, not a native FPS benchmark or complete acceptance. Owner's
subsequent hands-on confirmation states the latest update is stable. This
accepts the reported slide-stability fix; the remaining D01 sweep is pending.

Verification: watched toolbar-fit, stable-frame and Danao glint-absence tests fail
before their fixes and pass after. Final `npm run check` passed strict TypeScript,
zero-warning lint and **1510 tests across135 files**; independent review found no
issues, with72 scene tests passing. Final Android export passed111 assets and
8,763,493-byte Hermes `index-cdf707724188bfe25835e75c5f411beb.hbc`; all53 original
photo SHA-256 values are unchanged and present. `git diff --check` passed.

Minimal native samples are outside Git at
`~/Pictures/ARgala-progress/2026-11-14/`: updated08 gallery screenshot and09 story
navigation clip, with captions and hashes. Raw failures, account and precise-map
screens stay private. New-stage full photo/metadata/locale/size, Help/recenter/
background/capture recovery and performance coverage remain incomplete; existing
mocked lifecycle coverage does not replace device acceptance. No Save, Share,
on-site GPS/Passport claim, publication or D02–D09 rollout occurred.

## Nine-destination gallery-first Exhibit rollout — 2026-11-14

Implemented and committed as `3541b48` on `feat/presentation-spatial-exhibit`,
worktree 254a. Owner confirmed Danao paging stable, approved the destination-specific
approach, and explicitly requested the other eight. All nine development Exhibit
choices now bind their own immutable profile, gallery media and stage scenery.
Classic stays the default; geographic admission, camera/capture lifecycle,
Passport, ACLC and existing native configuration are preserved.

Final `npm run check` passed strict TypeScript, zero-warning lint and **1,554 tests
in 136 files**. Tests exercise all nine actual scenes/all 20 chapter openings, all 53
gallery photo sources, full captions/credits for 27 destination × language cases and
per-destination session-screen background restoration. Profile/loader/selector
cases failed before implementation and passed after. Independent fresh review:
no actionable findings; 265 tests in nine files passed. Some adversarial loader races
and arrival-name isolation remain covered by D01 cases plus inspection rather
than an exhaustive destination-switch matrix.

Final Android export passed 111 assets and an 8,780,168-byte Hermes
`index-bc58c99a3011417a15ce6a56d65b83bf.hbc`. All 53 original photo SHA-256 values are
unchanged and present. No dependency/native changes, new APK build/install, OTA,
Places/Routes action, push/merge or external publication occurred. Original SDK/auth
working-tree changes remain excluded from these commits.

Physical continuation used the same SM-A536E / Android 16 accepted development APK,
1080 × 2400, 420 dpi, font scale 1.1, dark OS and USB Metro from worktree 254a. All nine
native stages reached tracking-ready and rendered distinct symbolic scenery.
The first new fern view was too wide; its shared new-scenery group was narrowed
and raised with a RED→GREEN framing check, then verified natively. Danao's
accepted composition stays unchanged. New scenes use 6–15 static contour meshes,
no particles, shaders, lighting or per-frame JavaScript updates.

The completed English native sweep is recorded by destination below. Every photo
has a settled real-device frame (with a longer repeat for D08 Photo 4), and every
chapter target was opened across these passes. This checks reachability and
sampled reader/caption rendering, not every story page or every metadata page.

| Destination | Gallery photos | Chapter entries |
| --- | --- | --- |
| D01 Lake Danao | 7 rendered | 3 opened |
| D02 Lake Kasudsuran | 5 rendered | 2 opened |
| D03 Lake Janagdan | 6 rendered | 2 opened |
| D04 Ormoc Mangrove Eco-Park | 6 rendered | 2 opened across passes |
| D05 Sal’s Pineapple Plantation | 6 rendered after transport restore | 3 opened |
| D06 Leyte Golf and Country Club | 6 rendered | 2 opened |
| D07 Alto Peak | 5 rendered | 2 opened |
| D08 Heaven’s Peak | 6 rendered, Photo 4 repeated after loading | 2 opened |
| D09 Sabin Resort Hotel | 6 rendered | 2 opened |

Synthetic selections sent while a transition or fresh-pose fence was still
settling were repeated from the inspected settled screen. Missed automation taps
and host-terminated shell sequences are not counted as completed native cases.

A USB reconnection during the pause removed adb reverse. Cached covers worked,
while uncached pineapple photos failed. Restoring TCP 8081 forwarding and
repeating the affected images succeeded, including the tractor story photo and
final cloud photograph.
These are development-server asset checks, not standalone APK WAN-offline proof.
A 3-second gallery sweep caught Heaven's Peak Photo 4 still loading; revisiting with
more time rendered it correctly. Captions and metadata controls remained available during
loading/failure, and captions/credits stay separate from photo navigation.

Heaven's Peak retained Gallery Photo 5 through Help, A+ large/A- standard and a
Home/MainActivity foreground return. Standard/large metadata counts changed 1/2 → 1/4
without changing the photo. A subsequent capture showed Preparing, then Explore
was visible at the next inspection; no process death or crash-buffer entry was
found and PID 15201 survived. The owner confirmed leaving the phone alone and
that the laptop had slept. This is consistent with the observed development
connection interruption; the precise navigation-reset mechanism was not
established. A fresh Sabin capture without that background step
successfully opened the real upright AR photo preview. Discard returned to the
same gallery, Previous 6 → 5 worked, and Close restored the coastal stage. Save and
Share were not invoked. This passes the fresh capture path, not a diagnosis of
the earlier interruption or exhaustive capture/recovery combinations.

One late warm-run snapshot reported PSS 1,946,500 KB / RSS 1,600,789 KB / swap PSS 440,194 KB.
It is a single observation, not an FPS benchmark or leak determination. Automated
Viro handlers and synthetic ADB gestures do not replace fresh physical finger,
TalkBack, all locale/size combinations, controlled tracking-loss or on-site GPS/
Passport acceptance. Owner's earlier physical Danao quick-tap/stability acceptance
and complete Classic sweep remain separate evidence. The final native camera-service snapshot showed no active camera clients after
Exit returned to the Exhibit selector. Final all-nine visual acceptance and
standalone packaging remain owner review/build gates.

Minimal curated samples remain outside Git at
`~/Pictures/ARgala-progress/2026-11-14/`, with source captions and SHA-256 index.
Only two stage screenshots (fern/fields) and one 18-second coast gallery/capture
navigation clip were added for this rollout. Raw photo-verification indexes,
failed captures and private account/map screens are excluded from that gallery.

## Photo Islands Danao first slice — 2026-11-14

The owner selected Photo Islands from an interactive browser comparison and
instructed implementation. Danao alone uses the new spatial layout pending its
physical checkpoint; other eight accepted front stages and Classic remain.
Geometry/spec/plan: `95bd8c5`; subsequent native implementation in the same
isolated presentation worktree. No auth/SDK/dependency/native changes were made
for this feature; the installed development APK remains the November 8 build.

Offline verification: `npm run check` passed strict TypeScript, zero-warning lint
and **1,565 tests in 137 files**. The new tests exercised exact-media selection
from six bay entrances, a separate resumable welcome, 2.25-unit focus, individual
Close transforms, turned bases, Help/tracking fences, stale callback retirement,
new-frame gallery restoration, chapter denominator/openings, all three actual
label resources, eight-stage isolation and the old Danao fallback. A fresh
read-only review reported no confirmed material issue and passed 108 targeted
tests in five files. Android export passed with 111 assets and Hermes bundle
`index-a27f79bf02ad271df89f518949d9a80e.hbc`. No APK build was run.

The Galaxy A53 (SM-A536E, Android16, 1080×2400, density420, font scale1.1,
dark OS) was reconnected through USB/Metro8081. Explicitly opened the development
presentation selector, chose Exhibit → Lake Danao → Start native AR test. The
native session reached tracking-ready, completed its entrance and rendered the
welcome photograph, label, static shoreline and new look-around hint. The photo
loaded after the early introduction capture; the settled frame shows the actual
bitmap. Full bay reachability, small-cover physical taps, alpha artifacts and
owner spacing acceptance are still in review. These observations do not grant
on-site GPS/Passport authority or establish all-locale/size/performance results.

Minimal actual-navigation samples are stored outside Git at
`~/Pictures/ARgala-progress/2026-11-14/`, separately from browser concepts and
private diagnostics in `/tmp/argala-photo-islands-device-2026-11-14/`.

### Owner refinement: larger standalone photographs — offline

The owner found the initial bays too small and loosely placed, requesting larger
standalone images with context only after opening and possibly nearer covers.
The phone powered off during review, so no further ADB interaction occurred for
this refinement. The first native render above concerns the earlier geometry.

The revised Danao welcome is width1.20 at2.1 units. Bay images alternate a
width1.18/radius2.1 raised lead and width1.02/radius2.2 lower companion, keeping
original bundled aspect ratios and complete images. Successful photo covers
have no text below; gallery captions/credits remain available after opening.
Bay centers−95/+65/+165 avoid the larger welcome; stories have vertical clearance.
Reader distance remains2.25. All other stages and Classic retain their behavior.

Targeted geometry/scene/gallery regressions passed128 tests/4 files. Full checking
initially found a session-screen assertion that assumed the old35° forward bay;
it now verifies the intended65°/2.45-unit story position in the actual host.
That session suite passed87 tests. Independent read-only review passed93 tests
in2 files and found no confirmed material issue. Native fit, physical quick taps,
alpha/depth and visual acceptance remain pending after the owner reconnects.
No APK or native build was performed; browser illustrations are kept separate
from the real-app sample gallery.

Final offline gate: `npm run check` passed strict TypeScript, zero-warning lint
and **1,566 tests / 137 files**. Android export passed with111 assets and Hermes
`index-81362df873b6d18d2bb8c778190b3a9a.hbc`. The updated illustrative browser
preview passed seven source-image decodes/opens, three story opens, context
reveal, Close, straight-on image fit in its simulated view, no browser/HTTP
errors and no overflow at390px; desktop/mobile renders were visually inspected.
These browser checks do not establish native fit or physical-device acceptance.

### Refined Photo Islands native return and pictured context — 2026-11-14

After the owner reopened the A53, USB/Metro8081 was restored and the same
November8 development APK used (SM-A536E/Android16,1080×2400,density420,font1.1).
The owner had accepted the refined browser's museum direction; native bay/touch
acceptance remains separate. Explicit Exhibit→Danao→Start reached tracking-ready.
The larger welcome photo rendered without labels. An early tilted view clipped
its left edge slightly; the subsequent settled first view showed the complete
image within the screen width. Photo1 context, Next→Photo2 and Close were observed.

This exposed a semantic mismatch after removing the gallery label: the static
welcome picture could open a different, previously viewed image. The standalone
welcome now binds its own media ID, while old labeled galleries still resume.
Gallery progress remains retained through Close and background restoration;
only a new accepted image tap chooses that picture. Main native IDs, camera,
2.25-unit reader, capture service and chapter/Passport boundaries are unchanged.

The real-scene regression failed before correction. Final `npm run check` passed
TypeScript, zero-warning lint and **1,566 tests/137files**. Android export passed
111assets, Hermes `index-d92db1b42eabc08c0729df7f67d3ea53.hbc`. Independent read-only
follow-up passed180 tests/3files with no confirmed issue. No APK was built.

Native repeat paged to Photo2, closed and then opened the welcome picture at its
correct Photo1 context. Several short synthetic taps during the return did not
select; an180ms stationary ADB gesture on the settled image did. The short video
shows a gap while browse geometry/images return after Close. This is not proof
of physical quick-tap reliability or a diagnosed input failure. The owner is
reviewing actual turns, three-bay reachability, size and finger taps before the
other eight destinations receive this layout. All-locale/size and controlled
tracking/background/capture combinations for the refinement remain unverified.

Private navigation diagnostics: `/tmp/argala-photo-islands-refined-device-2026-11-14/`.
Only useful, inspected samples will join the existing local curated gallery;
raw Maps/account views and browser concepts stay separate. The camera was
confirmed released at the temporary Exit for the correction, then explicitly
reopened for owner review. No on-site GPS/Passport authority follows from it.

The owner subsequently reported **“Looks good and taps are reliable”** after the
prompt to turn to the three photo pairs and try a picture, Next and Close. This
accepts the refined Danao direction/spacing and physical taps for rollout. It is
owner-reported device evidence; it is not an independent seven-entry sweep or
every locale, size and lifecycle combination. Expansion to the other eight
destinations is now authorized by the agreed Danao-first checkpoint.

### Allnine Photo Islands rollout — offline gate

Following the owner's Danao physical acceptance, allnine immutable Exhibit hosts
now use Photo Islands. All53 original media IDs have distinct entrances, with
ordered pairs and a final single when required. Exactly20 original chapters
remain; extra photo-only bays do not synthesize content or openings. Portraits
retain their full proportions within1.05 height; story controls clear the lowest
photo by0.16. Each destination retains its previous symbolic welcome scenery.
Danao's accepted dimensions/angles and the2.25-unit reader are unchanged.

RED:20 failures in new rollout/scene tests against the Danao-only implementation,
with88 existing cases still passing. GREEN:200 tests/4files, including all53
sources individually selected through actual scenes,20 chapter behavior, portrait
bounds, focus/Close scale, no cover labels and allnine session restoration.
The first full check caught a new test's string-vs-DestinationId tuple typing;
the parameter array was made literal, without changing runtime source.

Final `npm run check`: **1,586 tests/138files**, strict TypeScript and zero-warning
lint passed. Android export111assets passed, Hermes
`index-a362fd5ccb88ecee062b4723a24d4fc9.hbc`. Fresh read-only review independently
passed200 tests/4files with no confirmed material issue. No native/dependency
change or APK build was made.

The new allnine native sweep has not yet started. The charging A53 entered its
Android DreamActivity/screensaver with keyguard showing; app launch waited behind
it. ADB remained connected and the process existed. Wake did not dismiss the
screensaver; the owner was asked to unlock. Do not diagnose an app crash or infer
new physical results from this state. The earlier allnine front-stage sweep and
owner's refined Danao acceptance remain separate evidence.

### Allnine Photo Islands — A53 entry/gallery sweep

After the owner unlocked the phone, the retained old front-stage scene was exited
and the Expo development client explicitly reloaded. The following observations
use source `3b824ae`, the existing November8 APK, Galaxy A53 SM-A536E/Android16,
1080×2400, density420, font scale1.1, English and dark OS. No APK was rebuilt,
installed or upgraded. Actual ARCore tracking and app controls were used; no
synthetic poses, GPS samples or admission were injected.

Allnine destinations reached tracking-ready and showed their image-only welcome.
For each, opening the welcome, advancing from Photo1 to2 and Close restored the
complete welcome and its destination scenery. Photo denominators remained D01=7,
D02/D07=5 and allothers=6. Full near-square Janagdan, long Mangrove/Golf headers
and the high-resolution Heaven's Peak entrance rendered correctly. Native photo
captions and Previous/Next/Close controls were visible. These are two-photo entry
checks per destination, not a fresh native sweep of all53 individual entrances.

The owner physically turned to Pineapple Plantation's portrait bay. Its full
SAL Queen sign photograph fit without cropping, with a visible gap before the
chapter2 control below. An actual native image hit opened the matching Photo4/6
and its caption; Close returned to that same bay. The taller companion's complete
standalone fit and Alto Peak's portrait bay were not independently inspected.
One synthetic Next attempt missed as the physical phone view moved; the captured
state remained Photo4, so it is not recorded as successful Photo5 coverage.

The same bay's chapter2 opened with1/3 session-only chapter progress, independently
of gallery activity. After the phone settled, Next reached page2/3 and Previous
returned to1/3. Close eventually restored the photo-only browse scene; an earlier
post-Close frame still showed its cover texture at reader size before settling.
The frame remained anchored as the owner turned; off-axis reader edges moved
outside the camera view. Automated taps taken at stale projected positions missed
and were retried against the visible controls. No coordinate/pose override or
implicit recenter was used.

Capture reached preview twice. The first preview followed a physical turn toward
an empty wall; after owner Discard, the same focused chapter/page returned. A
second capture visibly included the standalone welcome photograph and field lines
in the native camera composite. Save/Share were not invoked.
The second Discard restored that same browse photograph and field scenery.
Final Exit returned to the Exhibit selector; Android camera diagnostics reported
`Active Camera Clients: []`.

Two inspected original screenshots were added to the external progress gallery:
`16-heavens-peak-standalone-islands.png` and
`17-sabin-islands-photo-context.png`. One eight-second navigation clip,
`18-pineapple-islands-capture-discard.mp4`, shows preview→Discard→browse. Its
off-axis camera framing is preserved; no Save/Share occurred. The gallery's SHA256
index was verified for all18 samples. Portrait diagnostics include personal room background and remain
private. This sweep does not establish on-site GPS/Passport behavior, all20 new
native chapter entrances, JA/KO glyphs, all reading sizes or measured FPS/memory.

## Assigned tester login — 2026-11-15

Restored assigned email/password sign-in and retained Guest entry with the
Seafoam Forest HeroUI form, keyboard-avoiding single scroll owner, password
visibility/autofill and English/Japanese/Korean instructions. The notice beneath
Sign in reads: “Registration is unavailable in this demo. Please contact the
developers to gain tester access.” There are no signup, password-reset or Google
actions. Email is trimmed; password contents are preserved. One synchronous
pending-action owner fences login/Guest, with UI work retired after unmount.
Unconfirmed accounts receive developer-activation guidance; SDK network/rate-limit
and credential errors remain translated at render time without raw diagnostics.

The new real-screen regressions failed against the Google-only screen before
implementation. `npm test -- src/features/auth src/features/journal
src/features/onboarding/navigation.test.tsx` passes **140 tests across 14 files**,
covering login, invalid fields/credentials, unconfirmed accounts, rate limits,
returned/rejected network/unknown failures, recovery, language changes, duplicate
and competing actions, keyboard-submit props, unmount completion, Guest durable
entry, session restoration after remount and existing journal merge/isolation.
Signup/OAuth/reset SDK spies stay unused by the screen.

`npm run export:android` passes with the existing dependencies and native config.
Full `npm run check`, independent review and delivery evidence follow below.
No dependency, Expo Updates/session config, AR, Passport or account-data changes
are included in the patch.

Hosted Supabase Auth configuration was inspected with the existing CLI login.
Only public signup changed (`disable_signup: false → true`). Independent readback
confirmed signup disabled, Email login enabled, general email confirmation enabled
(`mailer_autoconfirm=false`) and Google disabled. No user accounts or passwords
were created or changed. The owner must provision one auto-confirmed account per
tester through the documented dashboard flow and share credentials privately.

Elevated `adb devices` returned no attached device. A53 keyboard/large-text,
EN/JA/KO rendered glyphs, assigned-account login/logout, reopening, Guest entry,
and preview APK OTA cold launches remain unverified. No device recording was
made, no credentials were captured and no APK build was started.

Completed local verification: `npm run check` passes strict TypeScript,
zero-warning ESLint and **1,604 tests**. A fresh independent reviewer found no
Critical, Important or Minor findings and separately passed **28 auth tests across
three files**, plus `git diff --check`. The review covered changed auth flows and
integration boundaries; unchanged dormant Google helper, broader AR/Passport and
unrelated provider/journal internals retain their existing verification limits.

## Explore, saved-place and featured media cleanup — 2026-11-17

Implemented the owner-approved conversation plan and image concepts in
`docs/superpowers/plans/2026-11-17-explore-cleanup.md`, retaining Seafoam Forest,
the existing native runtime and the separate ACLC pilot.

Startup now uses a shared branded JS bootstrap and mounts the ordinary Explore
shell while GPS is pending. The temporary standalone search form is removed from
the startup flow. Unselected category chips have white surfaces, forest-tinted
borders, category icons and restrained shadows. Shared loading rows keep the
spinner beside wrapping localized text. Ordinary selections show distance without
AR activation wording; Google Maps is the compact/expanded primary action, with
Directions/Save secondary. The old ordinary details route redirects without
lookup authority; its redundant content is removed and all navigation producers
now return to Explore. Featured pages remain.

Native POI names/coordinates become typed partial seeds immediately; they never
become complete discovery responses. Explicit selections and single-use,
principal-scoped 30-second map handoffs may fetch missing details once, after
native readiness. Pending commands retire on focus/foreground loss, replacement,
Close or expiration; unknown URLs remain display/recovery-only. General Search
also fails an offline action immediately instead of queuing it for reconnect.
Complete same-language cache responses retain their original response age.

Saved Google places now require a user-written label and optionally a user-written
note/address. The local version-3 envelope holds the existing ID journal/sync
state plus device-local metadata in one durable write. Google names, addresses,
provider responses, photos and location history are not written there. The cloud
wire format remains ID/stamp-only. Guest/account transfer, failed saves,
in-flight sync acknowledgement and principal replacement preserve isolation.
Saved pin coordinates are removed 30 days after their original capture; labels
remain, and merge/re-save cannot extend capture age. Old/other-device ID-only
bookmarks retain explicit Open/Edit label recovery without a background lookup.
The Save form uses a full-width HeroUI Dialog portal with one keyboard-aware
scroll owner; it no longer grows the compact button column. Busy Back/backdrop/
Cancel and duplicate submission are synchronously fenced; late callbacks cannot
close a replacement form.

All nine main destinations have persistent static bitmap markers, derived from
editable SVG using the existing logo geometry. Saved bookmark markers are
viewport-bounded to 100 with an overflow hint; matching result/saved/featured
identities deduplicate. Seven exact Google display associations are backed by
public listing evidence in `docs/design/explore-cleanup/google-place-associations.md`.
D02 Lake Kasudsuran remains unresolved; the discovered D07 Alto Peak candidate
pointed elsewhere and was rejected. They retain their curated pins/sheets, but
unverified Google results remain ordinary. Display associations grant no AR
activation policy, Passport entitlement or replacement route entrance.

Featured sheets/pages share image-only carousels containing all 53 bundled photos.
Any photo opens a paging contain-mode viewer with original proportions, bottom
caption/credit and safe-area Close/Previous/Next. The viewer decodes the selected
and adjacent photos. Visitor lists retain every supplied item with activity,
preparation and safety prefixes. Listing cards use a photo-led forest fade with
separate photo/title hit areas, and Passport uses a single closed-book/globe icon.
The shared arrival presentation no longer repeats destination names or uses the
large generic mint box. Availability and development provenance remain truthful;
public UI no longer describes internal content-approval workflow.

Regression evidence includes the original real-map failures (GPS-gated fallback,
missing native-POI identity during loading and hidden compact Maps action), atomic
journal/expiry failures, all-photo viewer failures, and actual Dialog placement/
busy/ownership failures before their fixes. An independent read-only review found
two confirmed integration defects: featured-page legacy bookmark aliases, and
GPS-dependent/duplicate handoff camera movement. Both received failing real-screen
regressions and fixes. Additional regressions cover late URL clearing, a handoff
first observed in the background, offline Search and installed SDK focus context.
The post-review targeted map/featured batch passes 134 tests; the Dialog/journal
batch passes 125 tests, and the offline selection-flow batch passes 12 tests.

The reconnected Galaxy A53 received the worktree JavaScript through the existing
development client on localhost:8081 (Android 16, dark system theme, English,
font scale 1.1, density 420). Physical checks covered the branded bootstrap,
map-first location loading, outlined/icon category pills, normal compact actions,
full-width Save form/input/Cancel, Passport/listing, featured pin/sheet and gallery,
and full-screen photo browsing. Temporary draft text was cancelled without saving;
account preferences, bookmarks and Passport were preserved. On-site AR, all nine
pin hit targets, a full large-font/JA/KO device matrix, and offline saved-pin expiry
remain unverified physically; regression tests cover their relevant logic.

The A53 exposed an additional real details failure: the paid response succeeded,
but React Compiler retained a render-time imperative missing-cache snapshot. Map
and the sibling AR discovery consumer now use a stable subscribed snapshot with
independent expiry and the original response timestamp. Five installed-compiler
regressions transform the real hook and consumer, reproduce the old failure, and
cover Details arrival, fresh Nearby over stale Details, cache reset/clear,
language changes and timer-only expiry without new requests. A focused independent
review found no further defect. After reloading the phone, an explicit Robinsons
native-POI tap showed the title immediately and the fetched street address in the
expanded sheet, with no stale recovery action. Normal collapse retained Maps,
Directions and Save. Device review also found the missing Cancel resource; all
three actual locale resources now have a regression and the English button was
verified on the phone. The photo viewer owns a light status bar on its dark canvas.

No APK was built, installed or upgraded for this change; no OTA/backend deployment
or provider verification batch was performed. Only deliberate native POI selections
requested live details. The design concepts remain distinct from the implemented
A53 screenshots captured locally during these checks. Final automated results follow.

Final verification on the completed implementation:

- `npm run check`: strict typecheck, zero-warning ESLint, **1,640 tests in 145 files passed**.
- `npm run export:android -- --output-dir /tmp/argala-cleanup-final-export`: passed with **117 assets**, Hermes bundle `index-7c008e3287ed6c6fcb78eb48e4473b11.hbc` (8.9 MB).
- `npm run check:native-patches`: passed, **0 files updated**.
- `git diff --check`: passed.

No dependency, app/native configuration, provider field mask, Edge Function or
native patch changed. Changes remain on `feat/explore-ui-cleanup`; no merge or push.

### Follow-up: Android sheet carousel and bootstrap alignment — 2026-11-17

The reconnected A53 reproduced a horizontal strip that could not scroll inside
Explore's Gorhom sheet. The same photos scrolled normally on the standalone page;
image loading was unaffected (the owner confirmed the apparent loading failure
came from disconnecting Metro). The sheet variant now uses Gesture Handler's
ScrollView through UniWind, as recommended by upstream Android troubleshooting:
https://gorhom.dev/react-native-bottom-sheet/troubleshooting. The page strip and
full-screen viewer retain their existing scroll owners. A focused regression
failed on the original RN scroll owner and passed after the change; it retains
all image sources and the later-photo viewer entrance.

On the A53, the sheet strip advanced beyond the first image, vertical content
scrolling still worked, and tapping the third photo opened “Photo 3 of 7” with
its matching image/caption. No paid provider requests or stored user data changes
were needed. Device checks were brief at 4% battery while USB charging. The shared
status row also gained an opt-in centered layout for Bootstrap's spinner and
“Getting things ready…” copy; regular status rows retain their wrapping layout.
The brief startup frame capture missed the JavaScript bootstrap, so the centering
change has code/CSS verification rather than a new captured native frame.

Checks: targeted gallery/page/map/shared UI **135 tests passed**; `npm run check`
passed strict TypeScript, zero-warning lint and **1,641 tests in 145 files**;
`git diff --check` passed. No dependency/native/configuration changes or APK build.

### Follow-up: featured star pins and Saved shortcut — 2026-11-17

Replaced the dense logo-in-pin artwork with a simple ivory star on forest, keeping
the existing pin outline/footprint and static-marker behavior. The SVG is rasterized
directly at 40×48, 80×96 and 120×144; larger outputs are not enlarged base bitmaps.
App logos, launcher artwork, map/selection semantics and AR admission are unchanged.
A short English A53 check verified the star rendering on D01 after Metro refreshed.

The last item in the scrolling category rail is now a bookmark-icon “Saved” action.
Its accessible label uses the existing Saved Places translation; short EN/JA/KO
copy is localized. It opens `/saved-places` independently of GPS, category choice
and search availability, without paid provider work. Featured remains pinned.
The A53 rail scrolled to Saved after Shopping; tapping it displayed Saved Places
and Your saved places. Back restored Explore and its selection. No bookmarks,
preferences or Passport state were changed; testing stayed brief at 3% battery.

The regression batch first failed for the absent rail action, missing localized
short labels and real-map navigation, then passed **92 tests**. Full verification
and final diff review are recorded below.

`npm run check` completed with exit 0: strict TypeScript, zero-warning ESLint and
**1,645 tests in 145 files passed**. `git diff --check` passed. Asset dimensions
were verified and the native rendered marker inspected; no APK build, dependency,
configuration, backend or native-patch change was needed. Japanese/Korean device
rendering and the full large-font matrix were not repeated for this small change.

## Permanent AR Showcase and native panel containment — 2026-11-18

Implemented the owner-approved [showcase plan](superpowers/plans/2026-11-18-ar-showcase.md) from `fdd3a55` on `feat/ar-showcase`. Profile and Settings expose AR Showcase to guests and accounts in every build; `/viro-ring` redirects to `/ar-showcase`. The nine accepted Photo Islands exhibits are the single featured presentation. The hidden ACLC diagnostic retains its development guards and owns its sample/audio defaults. Public scene/session hosts require explicit content and loaders; verified entries restrict gallery media to their already-authorized content and support the existing up-to-12-chapter contract without changing the supplied 20 chapter positions.

The guided photo-led picker/preparation, permission/loading/recovery, live utilities and EN/JA/KO copy retain Seafoam Forest and the native AR palette. Showcase geography is bypassed, while actual support/camera/tracking checks remain. Demo Passport and introduction completion live only in the showcase root/principal, reset on exit/reset/replacement, and never write real visits or sync. Accepted native readiness commits its one-time demo event before immediate Background/Back; foreground-token guards reject retained Start/Allow/Retry/native-ready callbacks, including the layout-before-passive-cleanup interval.

Photo covers preserve all 53 original sources and aspect ratios inside the painted rounded frame boundary. Removed the square decorative reader backing. Caption metadata controls moved from `-.535` to `-.525` so their painted corners stay within the reader while clearing captions. Buttons retain visible rounded-alpha ViroQuad surfaces, a single completed-click owner, accurate quad hit testing and disabled/retired callback fences. The alpha mask rounds paint; it does not remove the quad's corner touch area.

**Verification:** final `npm run check` passed strict TypeScript, zero-warning ESLint and **1,681 tests in 148 files**. Android export passed **116 assets** with Hermes `index-5aaac041eec42707c4d6509e94fc2551.hbc` (8.9 MB as reported by Expo); native patch verification passed with **0 files updated**. Regression-first checks covered public release/no-flag guest/account entry/all nine destinations, import timeout/retirement, demo progress isolation/reset, foreground action leases, immediate-ready interruption, authorized media subsets and 4/12-chapter real-entry fixtures, all-photo containment, reader/toolbar boundaries and callback retirement. Fresh independent review found five issues plus one late-ready regression; all were corrected and scoped re-review found no remaining issues. The final native surface correction was also reviewed without new findings.

**Galaxy A53 evidence:** SM-A536E / Android 16, 1080×2400, override 420 dpi, font scale 1.1; existing development APK version1.0.0, last updated 2026-11-17 08:52:39. USB Metro used release-mode JavaScript (`dev=false`, minified), spike flag `0`, and `EXPO_NO_METRO_LAZY=1`. Profile displayed the permanent entry; the showcase picker and D01/D02 preparation rendered, explicit Start opened the real camera, and after the owner placed the phone in light a fresh D01 session established tracking and displayed its gallery. The owner initially reported that every panel button was blocked by the custom-geometry experiment. After restoring painted Quad surfaces, the real gallery advanced to Photo2 and the owner explicitly confirmed **“All respond now”** for Next, Previous, More text and Close. This is actual finger-interaction evidence for those D01 controls.

**Native findings and limits:** custom ViroGeometry attaches to its native node while empty in the pinned Android renderer; the node caches an empty bounding box, and later vertex updates do not invalidate it. The proposed custom button meshes passed mathematical/component tests but failed physical hits and were removed. Adding a direct mesh handler was not accepted as a fix. No dependency/native patch or rebuild was introduced. A separate SIGSEGV at 06:05:13 occurred during rapid development-client relaunch: the matching `libreactnative.so` trace points to a mounting override delegate virtual call, with an invalid package-text pointer. Its cause is unconfirmed; subsequent fresh D01 entry and the owner-accepted control test succeeded. No general crash-free claim follows.

Cold lazy Metro scene compilation exceeded the bounded 20-second import owner and correctly exposed explicit Retry; full release-bundle device validation used lazy bundling disabled without widening that deadline. Full exported/standalone-APK offline behavior is distinct from this USB development-client test. The exhaustive all-nine/53-photo/20-chapter device sweep, Japanese/Korean and large-text device matrix, capture/recovery sweep and isolated reload-crash diagnosis remain open. Existing on-site admission, real Passport, provider authority and synthetic-audio restrictions remain in force. No new APK, OTA, publication, merge or paid Places/Routes action was performed.

Curated successful picker/preparation samples and an evidence index are outside Git at `~/Pictures/ARgala-progress/2026-11-18/`. Raw native/debug/account/location captures are kept separate.

## Showcase feedback refinements — 2026-11-18

Removed the AR photo header's decorative icon, the floating showcase notice and the introduction's Skip action. Native introductions still finish on their existing automatic timer, including reduced motion; no tracking, admission or native touch geometry changed. The destination picker now uses a forest-tinted border and mint card footer. EN/JA/KO entry and preparation copy explicitly describe the showcase as a remote demo that bypasses location checks and explain that normal destination AR requires a physical visit. Removed obsolete notice and Skip translations.

The updated real-screen introduction regression failed against the former Skip action, then passed after its removal: tracking readiness starts the introduction, early interaction stays blocked, and timed completion enables the chapter while recording completion. Targeted session/showcase/photo checks passed **118 tests in 3 files**. `npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**. Android release export passed with the spike flag disabled (117 assets; `index-e8ad2396ac92b00e10aedcb86284045f.hbc`); native patches verified with zero updates. `git diff --check` passed.

On the same Galaxy A53 configuration and existing APK recorded above, reloaded minified release-mode Metro JavaScript and inspected the English picker, D01 demo preparation, automatically completed live entry without the floating notice/Skip action, and a successful camera/AR photo preview with a text-only header. The generated test photo was discarded rather than saved or shared. Japanese/Korean and enlarged-text device rendering were not repeated; the earlier exhaustive device-sweep and relaunch-crash limits remain open. No APK/OTA, native changes, paid provider action or publication.

## Help, photo actions and featured photo fade — 2026-11-18

Refined live AR help into three readable sections for discovering tiles, page/caption/text controls and explicit Recenter. EN/JA/KO guidance follows the actual control labels. Kept the bounded shared scroll owner, camera session and interaction fence. Save to gallery remains the full-width primary photo action; Share and Discard share an equal-width secondary row with wrapping labels and existing busy/disabled/recovery behavior.

The Featured Destinations card seam came from a second blurred image cropped independently inside a fixed-height strip, followed by a rectangular title scrim. Removed both discontinuities: one full-card source photo now fades continuously into forest using the existing SVG gradient. Rounded clipping, image failure recovery, photo viewer and separate map handoff remain intact; no new dependency or native change.

**Checks:** targeted session/photo/catalog/viewer suites passed **163 tests in 4 files**. `npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**. After final Japanese/Korean control-label edits, the session suite passed **86 tests**. Android release export passed with the spike flag disabled (117 assets; `index-5c9c8d4eb0fcb2bd8dedc7a626319164.hbc`); native patches verified with zero updates. `git diff --check` passed.

**Device:** same Galaxy A53 / Android 16 / 1080×2400 / 420 dpi / font scale 1.1 and existing APK described above; refreshed minified release-mode USB Metro. Inspected the actual Featured Destinations card's continuous fade, live D01 help with visible dismissal, return to the surviving camera and successful captured-photo preview showing Save above the shared Share/Discard row. Discarded the generated photo without saving/sharing, and left live help available for owner review. The old Metro process had stopped between review turns; restarted the local server and reopened successfully after its initial connection error. No new APK, OTA, paid Places/Routes action or publication. CJK/large-text device and exhaustive all-nine coverage remain unverified, as do the earlier independent native crash limits.

## Shared destination card style and centered photo loading — 2026-11-18

AR Showcase now uses the Featured Destinations photo-card treatment: one full-card photo, rounded clipping, continuous forest fade, white title and trailing white action indicator. A shared `DestinationPhotoCard` owns the photo/fade so both lists stay consistent. Showcase retains its full-card demo-selection action and stamp indicator; Featured retains separate photo-viewer and title/map actions. No entry, Passport, geographic or provider authority changed.

The AR photo loading overlay already centered its child, but the nested status row used a growing, left-aligned text layout. Switched that row to its existing centered variant so the spinner and wrapping label center together. Existing preview load/error/deadline and busy-action tests remain unchanged.

**Verification:** targeted showcase/catalog/photo suites passed **77 tests in 3 files**; `npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**. Android release export passed with the spike flag disabled (117 assets; `index-8a636f1ee4d8aab52fd787bf5242fc46.hbc`), native patches verified with zero updates, and `git diff --check` passed. On the same A53/APK/density/font configuration, refreshed minified USB Metro, inspected D01/D02 showcase cards and tapped the D02 photo to open its correct demo preparation screen; Android Back returned to the picker. The transient photo-loading alignment was checked through the existing centered layout and preview tests; it was not captured in a device screenshot. CJK/large-text device and prior broader native verification limits remain open. No APK, OTA, paid Places/Routes request or publication.

## Nearby reminder and AR preparation copy — 2026-11-18

Rewrote the individual featured-destination nearby-reminder explanation, enable label, optional Android permission explanation, requested/used statuses and setup/error guidance in EN/JA/KO. Removed internal terms such as best effort, monitoring, modules and registration. The copy retains one-time delivery near the existing approximately 150 m radius, possible delay/non-delivery, the distinction from confirmed arrival/Passport stamps, explicit permission/settings actions, no route/location-history storage and the ability to turn reminders off. Only locale values changed; consent, scheduling, storage and eligibility logic remain untouched.

Retained the owner's accepted earlier preparation-copy refinement: “Before you begin,” simpler camera guidance, and a plain-language demo/on-site distinction. Corrected the stale introduction sentence that offered the removed Skip action.

**Verification:** final targeted reminder, destination, showcase and session suites passed **188 tests in 7 files**. Final `npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**; `git diff --check` passed. On the same A53/APK/density/font configuration and minified USB Metro, inspected the English D01 preparation copy, then the actual D01 details-page reminder explanation/button/status. Left the details page at that reminder for owner review. No reminder was manually enabled/disabled, no permission setting changed and no paid provider action was invoked. The permission dialog and JA/KO/large-text device rendering were not repeated.

The development client failed one reload at 07:06:57 with `IllegalArgumentException: App react context shouldn't be created before` in `DevLauncherAppLoader.onReactDelegateWillBeCreated`. Reopening the development-client link recovered the app for the details-page inspection. This is distinct from the earlier native SIGSEGV; no fix or general startup-reliability claim is made. Raw trace: `/tmp/argala-reminders-reload-crash.log`. No APK, OTA, native change or publication.

## Remove redundant reminder status — 2026-11-18

Removed the normal bottom requested-status message and its EN/JA/KO resources at the owner's direction. The destination's explanation and enable/disable button remain; setup errors and recovery actions still appear when needed. No controller, permission, scheduling, persistence or radius change.

`npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**; `git diff --check` passed. Reloaded the same A53 development APK through minified USB Metro and inspected the actual D01 reminder section: explanation, Turn off reminder button and no redundant status paragraph beneath it. No reminder enable/disable action was issued by the agent. The development-client reload error recorded above recurred at 07:19:09 and recovered after reopening the development-client link; native startup reliability remains unclaimed. No APK, OTA, paid provider action or publication.

## Explain map-sheet AR unlock conditions — 2026-11-18

Changed the featured map-sheet AR heading to “Unlock AR at this destination.” EN/JA/KO guidance now explains that visitors need to reach the actual destination and have their current location confirmed before AR unlocks. Updated pending, distant, approaching, nearby and checking copy consistently. The unavailable state still explicitly says AR is not available yet, describing the arrival requirement conditionally rather than implying new availability. No admission, activation radius, native scene or geographic authority changed.

**Verification:** arrival-invitation, map and proximity suites passed **152 tests in 9 files**; `npm run check` passed TypeScript, zero-warning lint and **1,681 tests in 148 files**. `git diff --check` passed. On the same A53/APK/density/font configuration with refreshed minified USB Metro, selected D01 through the actual featured-list title action, expanded/scrolled the Explore sheet and inspected the full heading and unavailable/arrival explanation. Left the sheet there for owner review. The map capture is private at `/tmp/argala-ar-unlock-copy-visible.png`. No explicit paid Places/Routes request, reminder preference action, APK, OTA or publication. CJK/large-text device rendering and real on-site unlock remain outside this copy-only check.

## Standalone AR overlay compositor correction — 2026-11-18

PR54 merged as e3a50d7 and the compatible preview OTA was installed on the A53's
non-debuggable internal preview APK, preserving the existing account and data.
Standalone AR then exposed a release blocker: Recenter/Capture were enabled at
valid native bounds but invisible, and Help painting stopped at physical y900.
The owner confirmed the missing controls. Standard/experimental export comparison
and a ScrollView overflow candidate did not fix it; the overflow candidate was
reverted in the follow-up.

SurfaceFlinger showed full1080×2400 app/Viro buffers, but the app's transparency
hint incorrectly covered `[0,900][1080,2400]`; HWC cropped the app layer to900px.
The native correction conservatively clears that optimization after the ARCore
view's normal transparency traversal. It preserves SurfaceView's actual alpha
hole, all existing renderer methods, JNI, camera bounds and touch geometry. See
`patches/viro-touch/README.md` for mechanism and Android source references.

The original packaged ARCore view failed the two new Robolectric checks. With
the appended override, all15 native tests pass, including the existing tap and
archive checks; cached Gradle guard fixtures reject altered package/AAR/listener/
ARCore identities. The previously compiled tap listener and the new artifact's
listener are byte-for-byte identical. Every other archive resource, native
library and class is preserved except the ARCore class receiving this method.
`npm run check` passes TypeScript, zero-warning lint and1,681 tests in148 files;
native patch verification, Android config and `git diff --check` pass.

App version1.0.1 retains the existing appVersion runtime policy and requires a
rebuilt preview; it cannot repair a1.0.0 installation by OTA alone. Preview builds
now increment the Android build number. Native preview installation and physical
compositor/footer/Help/capture acceptance are pending at this record's creation.
No production update, store submission, provider request or reminder change.

## Destination review refinements — 2026-11-22

The Directions entrance alert uses two fresh foreground fixes at least three
seconds apart, each with a raw distance of at most 20 m and reported accuracy
of at most 50 m. The display distance rounds independently. Consent, conservative
65 m exit confirmation and per-approach deduplication still belong to the entrance
alert. Polygon unlock and background reminders retain their existing owners.
Boundary tests cover 19.99, 20 and 20.01 m, an accuracy above the ceiling, stale
and implausible fixes, and exit/re-entry. EN/JA/KO screen tests cover the entrance
card, consent and notice on Explore and Directions and exercise the distinction
between a confirmed entrance and an ineligible polygon.

Destination pages use one localized History paragraph per destination and retain
matching bundled visuals and captions. The viewer carries credit, licence where
supplied and school-use details. The full research handoff still records the
sources, including Lake Danao's unbundled figure. Both development guards protect
the celebration preview. Its shared dialog has one preview close action and
never calls the verified unlock or launch handlers.

Nearby results keep the original two-minute deadline. The results page suspends
the AR session and camera, GPS and heading ownership. Closing uses the existing
session recovery path and directional cards wait for fresh alignment. Opening and
closing do not submit another scan. Google Maps and supplied provider credits
are shown on the results page. The owner-selected omission on the camera view
differs from the published [Places attribution policy](https://developers.google.com/maps/documentation/places/web-service/policies?hl=en).

TypeScript, zero-warning lint and all **1,789 tests in 155 files** passed with
`npm run check`. The release-mode Android Hermes export with the preview flag
enabled contains the Nearby results screen and excludes the celebration preview
button identifier and its action text. `git diff --check` passed.

Galaxy A53 review used the existing 1.0.2 development APK (version code 2) over
USB Metro, at the original 420 dpi and 110% font scale and temporarily at 480 dpi
(360 dp wide), 150% font scale and disabled system animations. Checked
inline History in English, Japanese and Korean, the festival photo viewer,
the entrance card and celebration preview in Explore and Directions, Android
Back, the live AR selector, weak compass copy, native camera release and
reconnect using Android camera-service state, and the expired results screen.
The original scan was retained after Back, and no new scan was required to
reopen it. A moving status line shifted the first action on device. The final
ordering places status above the actions. The original English, density, font
scale and animation settings were restored. Field acceptance remains open
for a real entrance notification and a separate polygon unlock.

## Editorial typography in the AR reader — 2026-11-22

The native reader now uses separate headings, hanging bullets and marked
callouts for all ten visit plans. Local annotations add paragraph breaks and
practical guidance to approved story text. The source wording, photo sequence,
caption credits and the 2.25-unit reader are preserved. Tests cover the ten
guides in English, Japanese and Korean at all three reading sizes, repeated
headings, long items, the native control hit owners and exact text and caption
anchors through repeated size changes.

The Galaxy A53 was absent from both USB enumeration and ADB during this review.
Native clipping, CJK glyph appearance, camera-background contrast and physical
touch acceptance remain pending on the existing APK.

### Galaxy A53 follow-up

Reviewed the existing development APK 1.0.2 (version code 2) over USB Metro
at 1080×2400, 420 dpi and 110% system text. In English, opened the Lake Danao
History reader, used Next and Previous, changed the reading size in both
directions, verified return to the same page at the original size, and closed
the reader. Reviewed live Japanese Kasudsuran visit guidance, including the
required-guide accent and indented activity list, and Korean Lake Danao
guidance at the largest reading size. The Japanese and Korean checks used
zero Android animation scales. Observed native glyphs and paging over the
mixed light and dark camera background. Android Back returned to the picker.

On the Japanese timing page, a full stop wrapped onto a line by itself.
The shared hard-wrap logic now carries adjacent text with closing CJK
punctuation and keeps opening punctuation with its following text. Repeated
the same native page over Metro and verified the full stop stayed attached.
English and the prior Android animation scales were restored. `npm run check`
passed all 1,814 tests and the Android bundle exported successfully.

## Visit guidance in Photo Islands — 2026-11-22

Five panels in the captured exhibit frame show localized visit essentials.
Getting there, When to visit and Safety sit in the upper row. Things to do and
Before you go sit below, and standalone History sits to their right. The
focused reader keeps the source guide wording and restores its section cursor.
The existing reading preference controls both views.

Automated layout checks cover 450 combinations of destination, section,
language and reading size. Angular bounds checks cover the full galleries,
each individual authorized photo as a welcome cover, and story-only exhibits,
including extra authorized chapters.
Scene tests exercise the painted hit surface, reading size changes, a 2.25-unit
focus, Close, Recenter, recovery from logical progress, reduced motion and
switching between Destination details and Nearby. Showcase and verified route
tests exercise their shared content and retain the existing Passport checks.

`npm run check` passed TypeScript, lint and all 1,836 tests in 156 files. The
Android entry and lazy exhibit bundles both built and served over Metro.
The Galaxy A53 disappeared from USB before the new exhibit could be opened.
On-device checks for the starting view, native text and touch, and large EN,
JA and KO text with reduced motion remain pending.

### Galaxy A53 follow-up and inner padding

The existing development APK rendered Lake Danao over USB Metro at 1080×2400,
420 dpi and 110% system text. In the initial recentered view, Getting there
appeared beneath the welcome photo and Safety was visible at the right edge.
The capture showed the heading touching a painted corner stroke. The guide
layout now reserves space inside the stroke, and the English activities label
reads “Things to do.” The updated panels and full Getting there reader rendered
at the largest reading size. An ADB press opened the reader, Close returned to
the group, and switching to Nearby and back preserved the exhibit. The Android
animation scales were restored after the run. Full physical look-around and
finger-tap acceptance, and the large Japanese and Korean device checks,
remain pending after testing stopped at 1% battery.

All 450 padded layouts passed. At the largest size, combining any pair among
When to visit, Things to do and Before you go exceeded the padded height in
all 30 destination-language combinations. The five sections remain separate.
`npm run check` passed all 1,836 tests after the padding change.

## ACLC Ormoc campus gallery — 2026-11-22

Featured Destinations and AR Showcase use the official college seal as the
cover and include the 2014 graduation photograph and the November 2026 DepEd
STEM Congress schedule excerpt. Tests exercise all three locales, caption and
credit paging, explicit source links and the exact external Maps listing.
The verified on-site route still receives the chapter media from the reviewed
November 19 handoff. Baseline checks preserve the other nine destinations and
all original History visuals.

`npm run check` passed TypeScript, lint and all 1,840 tests in 156 files.
The Android export contained byte-identical copies of all three D10 assets.
The connected A53 had a release APK installed. The refreshed Android screens
and Viro rendering were outside this device check.

## ACLC school exhibit package — 2026-11-26

The owner-supplied D10 school exhibit package replaced the Featured and
Showcase copy in English, Japanese and Korean while retaining the chapter IDs
`overview`, `chapter-2` and `chapter-3`. The D10 gallery now has ten entries:
the Lilia Avenue cover, courtyard, entrance, CHED visit, ProofPass, tourism
team, leadership summit, school seal, 2014 archive and the November 2026 STEM
Congress excerpt. Chapter media bindings are `chapter-2` → ProofPass and
`chapter-3` → tourism team; `overview` remains text-only. The courtyard and
entrance originals are bundled as 2048-pixel display derivatives; the supplied
originals remain outside the repository in the handoff package. Verified
on-site AR still uses the reviewed 19 November chapters in
`destination-D10.json`, and D10 continues to withhold in-app AR capture.

History now reads *Two addresses in Ormoc* and cites the April 2015 CHED
senior-high list, the school’s own Lopez Jaena spelling, the March 2022 TESDA
diploma register and the May 2025 DepEd pilot memorandum (`H29`–`H32`). The
2014 graduation archive keeps its original bytes, caption and credit. The short
visit-guide panels and the D10 editorial anchors were rewritten for the new
copy, and the five photo-island bay angles were checked against both the normal
and twelve-chapter guide layouts.

`npm run check` passed TypeScript, lint and all 1,840 tests in 156 files.
`npm run export:android` completed, and all ten D10 assets were present in the
export with byte-identical SHA-256 hashes. `git diff --check` reported no
whitespace errors. No APK was built for this package; Android screen, native
Viro text/image rendering, touch delivery and the new photo proportions remain
device-unverified and require separate build approval.

### D10 device verification over adb — 2026-11-27

An over-the-air update was published to the existing `preview` channel rather
than building an APK: update group `41ae78e4-25a6-4d8e-9a8e-754094bf87a0`,
runtime version 1.0.2, commit `d788940`. The installed preview build
(`versionName 1.0.2`, `versionCode 3`) requested updates through the embedded
`expo-channel-name: preview` header. `--environment preview` supplied the same
sensitive Maps key and Supabase variables, so `mapsConfigured` stayed true and
the Explore map rendered.

Tested on a Samsung Galaxy A53 5G (`SM-A536E`), Android 16, over USB adb:

- The app downloaded the update on the first launch (`DownloadComplete`,
  `NEW_UPDATE_LOADED`) and ran it on the second (`NoUpdatesAvailable`).
- Featured Destinations showed the ACLC card with the new 16:9 courtyard cover.
- D10 details showed the new summary, `Campus gallery — 10 images`, and the
  full-aspect gallery viewer from 1/10 to 10/10, including the school seal, the
  2014 graduation archive and the November 2026 STEM Congress excerpt, each with
  caption, credit and source where applicable.
- History showed the *Two addresses in Ormoc* body text.
- AR Showcase opened the D10 demo with the courtyard and tourism-team imagery,
  the short visitor-guide panels, and the `chapter-2` ProofPass reader. Tapping a
  native card opened the reader, confirming touch delivery.
- The Nearby Places layer listed results (20) and a 263 m Google Maps place.
- Leaving AR awarded the D10 demo stamp (`1 of 10 destinations explored`); demo
  progress is showcase-local and resets on exit as designed.
- `logcat` loaded `NotoSansCJK` for Viro, so the CJK fallback path is active.

ARCore lost tracking while the stationary phone faced a featureless wall, so the
remaining chapter turns and an actual Japanese/Korean AR glyph pass were not
completed in this session. The ARCore content-provider `Unknown authority`
warning appeared in `logcat`; tracking had already worked before the wall, so it
was not treated as a session failure. No APK was built. These residual checks
still need a short handheld pass.

## Location diagnostics and Nearby browser preview — 2026-11-27

The development readout reports the active admission model’s decision, measured
fix age, accuracy, containment and corroboration. Tests cover the current
lease, both build guards, stale and repeated samples, jump and gap resets, and
existing Nearby lane order and preferred-place priority. `npm run check` passed
type checking, lint and all 1,843 tests across 156 files. Release eligibility
thresholds and public Nearby screens use their existing behavior.

Chromium exercised the preview at 1360 × 900 and 360 × 750, with 150% root text
size and long English, Japanese and Korean fixture names on the narrow screen.
The walkthrough covered keyboard activation, clustered bearings, a preferred
card, weak heading and lost GPS, result expiry while viewing a place, return to
camera, and saved settings round-trip. All requests stayed on localhost. The
local preview bundle also built successfully.

ADB listed no connected device. The diagnostic panel’s native layout, outdoor
GPS timing, foreground and background arrival delivery, AR tracking, compass
alignment and physical taps remain field checks. See the
[location field guide](ar-location-field-guide.md).

### Nearby spacing follow-up

Applied the owner’s preview settings for the 3.05-unit radius, 0.55-unit lane
spacing and 16° same-lane separation. The saved 359° heading and 52° field of
view are browser defaults. A regression checks that two bearings about 15.5°
apart now occupy separate lanes. The browser walkthrough passed again,
including the clustered preset and selecting a preferred card.
`npm run check` passed all 1,844 tests across 156 files.

The Galaxy A53 ran the installed preview APK (1.0.2, version code 3). Indoors,
Lake Danao Showcase reached tracking-ready, Nearby showed 20 results after a
scan, and floating cards appeared. An ADB tap on a floating card opened its
individual result. Show card in AR returned to the camera with the 20 results
retained. This exercise covered the installed layout. The updated native
spacing and outdoor sensor accuracy still need device verification.

### Direct Maps handoff from Nearby cards

The Showcase integration test drives native tracking and heading callbacks to
make a floating card actionable, then verifies that one tap opens the Google
Maps URL for the scanned provider ID without starting another Places request
or opening the results screen. A retained tap after tracking loss is ignored.
The separate View results action remains available when tracking is limited.

The browser replay covers the simulated Maps handoff and the separate current
and proposed results flows. `npm run check` passed type checking, lint and all
1,844 tests. The proposed list remains available for browser review. The installed Android preview predates this handoff change.

### Browser results footer and compact Maps actions

The browser opens in Proposed. Return to AR stays pinned beneath the scrollable
results and place detail, including when results expire. Each proposed result
has a compact Maps action with the full place name in its accessible label.
Chromium verified the pinned footer while scrolling, keyboard navigation,
expired-result recovery, and long EN/JA/KO names at 360 × 750 with 150% text.
Type checking and preview lint passed.

### Approved results layout on Android

Nearby results use distance-ordered rows when an origin is available, with a
compact Maps action and a safe-area footer outside the scrolling content.
Opening a place name shows its detail inside results. Android Back returns
from detail to the list, and Return to AR closes either view. The obsolete
Show card in AR action and its app-only preference state were removed.

The Showcase integration test verifies the footer on list, detail and expiry,
the direct Maps action, ignored expired actions, and Back navigation.
The new counts and Maps labels resolved in EN, JA and KO. `npm run check`
passed all 1,844 tests, and the Android JavaScript bundle exported successfully. The installed preview predates this
layout and native visual verification is pending.

## AR field-test readiness — 2026-11-27

Checked AR source revision `89adc5a`. `npm run check` passed 1,844 tests
across 156 files. The native patch verification, Android configuration,
destination-content SQL checks, browser walkthrough and Android JavaScript
export passed. The Viro test passed all 15 Java/Robolectric cases and the
renderer version and checksum guards. Its first run stopped on read-only
generated test archives. Making the two cached outputs writable resolved it.

Loaded the app's catalog, approved geometry and arrival model for all ten
destinations. All had launch-ready EN/JA/KO chapters and registered polygons.
Synthetic fixed readings at each Directions point matched the expected
containment after 3 s of corroboration. D02, D03 and D07 entrances were outside.
D08 and D10 entrances were about 23 m and 6 m inside, respectively. Refer to
the [field guide](ar-location-field-guide.md#entrance-checks-for-the-field-pass)
for the rounded boundary distances.

The charging Galaxy A53 ran the installed Preview 1.0.2, version code 3.
Lake Kasudsuran Showcase opened, displayed and dismissed Help, and returned to
the exhibit with Recenter after a brief background transition. Testing ended
at 6% battery with the camera closed. This Preview predates the latest local
AR changes. Native verification of the updated Nearby layout and Maps
handoff, outdoor unlock timing, physical touch and compass alignment remain
field work. No APK or update was published.

## Outdoor AR feedback — 2026-11-28

Sampled both outdoor recordings. The first showed a restoring notice flush
with the viewport around 03:09. The second showed an isolated History caption
around 00:56 before the reader settled. Verified ACLC now captures all ten
bundled school-gallery images while retaining its chapter bindings and capture
policy. AR notices share a 16 dp gutter and 12 dp stack gap, and recovery
uses one status notice. History’s image caption waits for focus completion.

The Nearby regression exercised a GPS accuracy drop, a held card’s Maps
handoff, rejection of a scan on the held fix, heading timeout and reacquisition,
and immediate hide on tracking loss. Result text has no tap target. Chromium
verified the read-only list, compact Maps actions, pinned footer, 150% text
at 360 × 750, and expired-results recovery. All 1,844 tests, the
destination-content checks, and the Android export passed. The installed
Preview predates these changes. The native layout and sensor buffer still need a handset pass
on the updated revision.

## AR view-switch performance — 2026-11-28

The focused AR run passed 654 tests across 52 files, including the outdoor
feedback coverage. The new regressions verify that the hidden Details ring
receives no pose transforms, restores the latest valid translation as Details
enters, and keeps the open reader on the same page. A single watcher sample
expires without intervening scene renders, and a queued Scan press checks the
live deadline even before the UI updates.

The owner tried the ACLC Showcase on the Galaxy A53 with Preview 1.0.2
(version code 3) before the new update was published and described the
baseline as much faster. That observation is the reference for the OTA
comparison.

On the updated Preview, the owner reported no noticeable speed difference
during handheld testing. AR was smooth with screen recording off, and Nearby
cards stayed visible through more heading fluctuations.

The follow-up card action opens the Nearby results list at the matching row,
with a 1.6-second mint highlight after layout. Google Maps opens from the
row's explicit Maps action. The interaction regression covers a tap during
the sensor display buffer, deferred scroll, highlight expiry, and retired
actions. All 1,847 tests and the Android export passed. Handset verification
of this follow-up remains pending.

## Final Android revisions — 2026-12-02

The Galaxy A53 has Preview 1.0.2, Android version code 3. The existing EAS
development build uses the same package and version code 2. The owner chose
to retain Preview and its local data.

The hosted journal and destination-manifest validators omitted D10. A linked
dry run listed only migration `202611190001`. Applied that migration with vault
updates disabled and verified D10 in both hosted definitions through the
read-only Management API. The isolated authenticated RPC test submits and reads
back a D10 bookmark and all stamps, including the separate legacy ACLC stamp.
Signed-in phone sync remains pending while the device is locked.

The preparation header uses the bundled destination image and clips the blurred
copy to the title strip. Capture uses an icon-only action where the school
content policy permits it. Saved-place label edits stay local and keep unexpired
provider details available under their original deadline. The foreground
entrance notice remains in the sheet, while the separately consented background
reminders become inactive after consumption.

Native rendering, physical capture and geofence delivery await handset
verification on the revised JavaScript. Preview remains installed.

TypeScript, zero-warning lint, the final Vitest run (1,852 tests in 156 files),
the isolated journal SQL suite and `git diff --check` passed. The Android
Hermes export passed with the Viro spike flag disabled.

Published the authorized Android Preview OTA for runtime 1.0.2. EAS update
group `ce197b0d-7fe7-48c7-b3a1-c92b6e8bcdca`, Android update
`01a235b7-72e6-770c-aa38-20cc7c5dd915`. The upload contains the reviewed
working-tree changes and uses the Preview EAS environment. ADB listed no
attached device during publication, so handset activation and signed-in sync
could not be checked.

### AR toolbar and story order follow-up

AR Details keeps Recenter, Camera and available text-size controls in one row.
The camera remains visible and disabled until the current native frame permits
capture. The ACLC and school-only History restrictions continue to apply.
Story readers open on prose and put all photos after it. Dedicated gallery
readers still open on their photos. Content offsets and image identity continue
to restore the current reading page.

TypeScript, lint, Vitest and the Android export passed. Live AR was left for
the owner to verify. This follow-up has not been published to Preview.

Published the follow-up to Android Preview runtime 1.0.2 as update group
`cf55749a-3aa9-44ca-bf59-e88477f7d2e3`. On the Galaxy A53, Expo Updates
reported a completed download for Android update
`01a235d2-7f69-7f9b-822c-8dfce9c4e31c`. A subsequent cold launch completed
with no further update pending. The phone was left at Lake Danao AR preparation.

## Nearby stability and Guest service guidance — 2026-12-03

The selected-destination and Showcase panels open their exact Google Maps
place on tap. The scan owns its origin, bearings, lanes and approximate
distances through the existing two-minute result lifetime. Initial alignment
still requires stable compass and camera pairs. Once aligned, the compass
listener stops and the current frame retains its north offset. A valid pose
restores the panels after tracking recovers in the same frame. New scans
retain the fresh GPS and explicit-action checks. The list is available
before alignment and during tracking loss.

Guest screens explain sign-in requirements for online Places and Routes.
Explore opens native map labels locally and preserves external Maps links.
Regression coverage verifies zero paid service calls from Guest actions and
maps HTTP 401 to sign-in guidance. The Explore address renders in the
measured compact header and is covered at larger text size in EN, JA and KO.

TypeScript, zero-warning lint, 1,877 tests in 156 files, Edge checks, Android
config, native patch verification, the Viro touch suite, the Android export and
the whitespace check passed.
The tests also cover retired taps, scan expiry, stable weak-signal display,
and same-frame recovery. Android Viro multisampling remains at the renderer
default pending the recording comparison. The test switch and measurement
procedure are in the [field guide](ar-location-field-guide.md#compare-ar-with-android-screen-recording).

[Android development build f9cf9673](https://expo.dev/accounts/mjfelecios-team/projects/argala/builds/f9cf9673-7f66-47bc-9f75-058a4f665ae9)
finished and passed APK signature verification. It matches the Preview APK's
package, version 1.0.2, version code 3 and signing certificate. The Preview
APK matched the handset's installed hash and was retained for reinstall.
The Galaxy A53 on Android 16 accepted an in-place installation and opened the
current production-mode Metro bundle over USB. Its existing signed-in
session remained usable. Explicit Nearby Search returned 20 live places.
USB disconnected before the selected-place and live AR checks could finish.

On reconnect, Guest Explore's search action opened the sign-in screen.
Showcase initially failed through production-mode Metro because its lazy
chunk loader expected a browser `location` global. Restarting Metro with
`EXPO_NO_METRO_LAZY=1` delivered a single bundle. The same APK then opened
the Lake Danao Showcase and created the native camera surface. The stationary
handset did not reach tracking-ready, so recording frame times and live
Nearby handoff were not measured in this pass.

A temporary Metro fixture verified the address wraps beneath the title at
font scale 1.1 on the Galaxy A53 and appears once at both sheet detents.
The fixture check also caught a Guest notice using an incorrect locale key.
The corrected notice is covered by a test that verifies the resources in
all three languages. The temporary fixture and load logging were removed.
The clean bundle is running over USB. A real returned address still awaits
a signed-in handset check.

### Guest action labels

Explore uses shorter search and details labels. Directions and Nearby show
a compact sign-in label while retaining the action-specific accessibility
label. Guest Directions and Save stack when the viewport is narrow relative
to the system font scale. The sheet regression covers this reflow in English,
Japanese and Korean. On the Galaxy A53 at font scale 1.1, the signed-in
Featured Directions and Save buttons still shared a single action row.
## Explore viewport search and Lake Danao entrance — 2026-12-14

Both Explore search controls use the current native map bounds with a 5 km
radius cap. Automated coverage includes GPS-independent search, recentering,
antimeridian bounds, bounds timeouts and cancellation, explicit provider retry,
and English, Japanese and Korean status copy. D01 Directions and foreground
entrance guidance use 11.058432884831944, 124.70696607447917. The new point is
outside the approved AR polygon.

`npm run check` passed TypeScript, zero-warning lint and 1,884 tests in 156
files. After reconnecting ADB, the Galaxy A53 ran the current Android Metro
bundle on the existing version-code-3 development APK. At 1080×2400 and 420 dpi,
an English keyboard search showed the loading spinner and the new empty panel
at both sheet positions. The empty panel also fit in the collapsed sheet at
150% system text. Lake Kasudsuran's explicit 500 m search showed the loading
panel and a live result with its Google Maps credit. The device pass covered
these rendered states. Automated tests cover the localized error and retry
states and the viewport request geometry.
Reinstalled the original Preview APK, verified its SHA-256 against the original
backup, and restored the phone's 110% system text setting.
