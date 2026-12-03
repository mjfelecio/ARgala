# ARgala location field guide

**For the field pass, test the Directions entrance and the on-site AR zone as two stops.** At the entrance, look for entrance guidance and the optional arrival notice. At a permitted point well inside the destination polygon, look for the verified unlock and use **Start AR**. The display pin, entrance point, Android reminder and AR polygon can be in different places. D10 (ACLC College of Ormoc) has an approximate Directions entrance and a separately approved polygon. Check school permission before entering.

## Run sheet

Use the same Android build for the series. Note the device, OS, build, approximate location grant versus precise grant, and whether location services were enabled. Start the device pass outdoors with an unobstructed sky and point the camera at a well-lit, textured scene.

| Destination | Permission / entrance landmark | Seconds to usable watcher fix | Entrance notice and distance | Seconds to AR unlock from first inside fix | Boundary / fix quality / decision if delayed | Tracking and tap result |
| --- | --- | ---: | --- | ---: | --- | --- |
| D__ | | | | | | |

1. From outside, open the destination in Explore or Directions. Check that the public guidance changes as you approach and Start AR stays unavailable outside. In a development build, set `EXPO_PUBLIC_VIRO_SPIKE=1` in the Metro environment before starting it. Open **Location diagnostics** next to the featured arrival controls. Use the normal destination entry, without the simulation action, for this pass.
2. Opt in to the foreground entrance notice. Stop at the intended entrance and record displayed distance, fix quality and whether the notice appeared. Test the optional background Android reminder in a separate pass with notification and background-location permission. Start outside its region and allow for Android delivery delay.
3. Walk to the permitted interior stop. Hold still long enough for multiple watcher callbacks and record the first usable inside fix and the unlock. A GPS dot can appear before the continuous watcher has usable evidence. The fastest qualifying pair spans at least three seconds. Measure actual delay rather than treating the requested watcher interval as a delivery guarantee.
4. Try the boundary from both sides, then go sufficiently far outside and return. Check that minor jitter does not replay the celebration. Compare a cold start to a return from background. Try camera permission on a fresh test session and record the difference between waiting for geographic eligibility, waiting for camera permission, and waiting for native tracking.
5. Once live, walk a short safe distance off the test point, then suspend and recover the app. Check recovery within the grace period and a fresh launch after expiry. On a registered account test an earned Passport stamp through the normal flow. Keep demo and verified evidence separate.
6. In Nearby Places, sign in and explicitly scan outdoors. Turn slowly with the phone upright and tap a floating card. Google Maps should open to that exact place. Use **View results** to open the separate list, check its Maps buttons and verify the **Return to AR** footer while scrolling. Repeat after a brief indoor GPS or compass interruption. Cards should stay available within the current scan while native tracking is normal. During tracking loss, use the list or wait for the camera to recover. Check real finger taps, long EN/JA/KO names, and readability in bright and low light.
7. For the presentation indoors, try **Profile → AR Showcase → destination → Start AR** against a textured, well-lit scene. Describe the Demo Passport as the showcase record. Have the browser preview ready to explain Nearby layout independently of GPS, account access and live camera tracking.

## Entrance checks for the field pass

The bundled coordinates were checked against the approved polygons using the
app’s geometry code. Distances below are straight-line distances to the
nearest boundary, rounded to the nearest metre. Confirm access on the ground
and choose a permitted point comfortably inside for the first unlock test.

| Destination | Directions point relative to the AR boundary |
| --- | --- |
| D02 · Lake Kasudsuran | Outside by about 1,813 m |
| D03 · Lake Janagdan | Outside by about 562 m |
| D07 · Alto Peak | Outside by about 864 m |
| D08 · Heavens Peak | Inside by about 23 m |
| D10 · ACLC College of Ormoc | Approximate entrance is inside by about 6 m |

## Systems and knobs

### Watcher and verified arrival

- **Foreground GPS** requests high accuracy, a 3 s time interval and normally 5 m distance interval. Explore, featured Directions, general AR and featured Nearby request 0 m so they can receive updates while stationary. Startup, including permission and service checks, is bounded by 15 s. Native delivery can vary. Foreground ownership, watcher health and sample timestamps are separate from the latest displayed position. A one-shot fix cannot restore watcher health or corroborate arrival. [Limits](../src/config/limits.ts) · [Location service](../src/features/location/service.ts) · [Foreground owner](../src/features/location/use-device-location.ts)
- **Verified admission** evaluates the raw reported fix against the selected destination’s approved polygon or multipolygon. The outer boundary counts as contained and hole interiors and edges are excluded. The accuracy ceiling filters fix quality. Containment still uses the reported point. The watcher must be healthy. Samples must be at most 10 s old, no more than 1 s in the future, with a finite accuracy from 0 to 50 m. The engine requires at least two different timestamps spanning at least 3 s. A changed fix at the same timestamp, out-of-order timestamp, missing evidence or jump exceeding `30 m + 12 m/s × elapsed seconds` clears the corroborating run. A gap over 10 s restarts it. The guarded legacy `pilot-aclc` diagnostic alone uses a 50 m circle. [Proximity](../src/features/destinations/proximity.ts) · [Geometry](../src/features/destinations/ar-geofences.ts) · [Approved geometry and mapping](../src/features/destinations/data/)
- **Approach and repeat visits** use distance plus reported accuracy for the 500 m approaching and 150 m nearby signals. An outside fix withdraws current entry eligibility. A witnessed exit clears celebration deduplication only after two corroborating readings over 3 s whose distance outside exceeds reported accuracy plus 10 m. Launch-ready content is an additional requirement. Diagnostic rows show the most recent model decision, current fix age, the accepted fix’s boundary relationship when evaluated, and the inside run. Repeated means the existing timestamp contributed no new evidence. The panel uses the active screen’s source and does not save or send readings. [Admission store](../src/features/destination-ar/admission-store.ts)
- **Native entry** starts with an explicit Start AR. The single-use entry is valid for 30 s, with geographic revalidation before first mounting and through initial tracking-ready. Native support, camera permission, scene geometry and tracking readiness are separate. The startup owner bounds an attempt with a 20 s deadline. A failed or interrupted initial start needs fresh eligibility and an explicit retry. Once native tracking-ready establishes admission, moving out of the polygon does not end it. Temporary tracking loss in a surviving frame retains the exhibit orientation. Suspension gives up to 5 min to recover the live session. [Entry intent](../src/features/destination-ar/entry-intent.ts) · [Native startup](../src/features/destination-ar/use-viro-startup.ts) · [Session](../src/features/destination-ar/session.ts)

### Entrance, reminder and walking

- **Foreground entrance notice** uses the approved Directions point and an active foreground watcher. Opt in for the destination. A raw fix within 20 m with reported accuracy ≤50 m begins confirmation. It uses the shared 10 s age, 1 s future tolerance and movement plausibility checks, plus 3 s of time-separated evidence. To rearm, distance from the entrance minus accuracy must reach at least 65 m and be corroborated. [Entrance logic](../src/features/destinations/entrance-arrival.ts)
- **Android nearby reminder** uses a separate 150 m OS region centered on its configured reminder point (activation point when present, otherwise the display center). It requires per-destination consent and Android permissions. It is one-time per selection, up to 10 destinations, and best effort. Android controls delivery and latency. [Reminder model](../src/features/arrival-reminders/model.ts)
- **Directions preview** uses the explicit route intent and a current foreground origin. Both latest position and continuous watcher timestamps must be current for the owner, ≤30 s old and ≤1 s in the future, with accuracy ≤100 m. The preview intent lifetime is 2 min. The submitted origin and destination are fixed for that route preview. [Preview](../src/features/directions/use-route-preview.ts) · [Intent](../src/features/directions/route-preview-intent.ts)
- **In-app walking progress** needs an explicitly started walk and matching continuous fix and watcher timestamps, age ≤10 s, and accuracy ≤25 m. Samples must be at least 1 s apart. Matching uses a corridor of `max(20 m, 1.5 × accuracy)` and a 3 m/s motion budget with accuracy allowance. Two fixes acquire progress and three outside the matching corridor establish off-route. Parallel/overlapping segments and large jumps withhold progress. Along-route steps cap at 75 m and large forward moves need corroboration. Arrival takes two fixes with ≤10 m accuracy and both straight-line and remaining route distance ≤15 m. Stop restores the full route. [Walking logic](../src/features/directions/walking-progress.ts)

### Browse and the two Nearby camera experiences

- **Explore search** can use a live center with the default 1 km radius or an explicit viewport search, capped at 5 km. A retained or browse center can show the map without qualifying as live GPS. **Featured destination establishments** search around the destination center within 500 m. These are discovery radii. [Explore](../src/features/map/map-screen.tsx) · [Viewport sizing](../src/features/map/search-state.ts) · [Featured establishments](../src/features/destinations/nearby.ts)
- **General AR** projects ordinary POI labels into an approximate 60° horizontal field, up to three labels. Its settings radius is 100 m by default and adjustable from 10 to 1,000 m. Fresh GPS (≤30 s, ≤100 m accuracy and healthy watcher) determines distance and activation. Projection also needs a true heading with quality ≥2 and age ≤10 s. The 10° degree readout and 8° hold threshold affect the readout only. Cached search reuse is bounded by 2 min and 100 m from its source center. [General AR](../src/features/ar/ar-discovery.tsx) · [Projection](../src/features/ar/projection.ts) · [Reuse](../src/features/ar/use-ar-places.ts)
- **Nearby inside featured AR and Showcase** needs sign-in and an explicit scan using a current foreground watcher sample (≤30 s old, ≤100 m reported accuracy, and ≤1 s in the future). It searches within 1 km and holds up to 20 unique results for 2 min. Both the list and the cards estimate distance from the captured scan origin. Opening the list temporarily suspends the native camera and the Nearby GPS watcher. [Scan and placement inputs](../src/features/destination-ar/nearby-mode.ts) · [Results and scan lifecycle](../src/features/destination-ar/use-nearby-mode.ts)
- **Floating cards** use the scan's distances and bearings. The allocator orders places by distance and then provider ID. It skips places within 1 m and tries five lanes with at least 16° clearance within each lane. The list includes places that crowd a bearing or have no visible card. Each card sits at a depth of 3.05 world units and opens the exact Maps place on tap. [Shared allocator](../src/features/destination-ar/nearby-card-layout.ts)
- **Featured AR heading** combines Android rotation-vector heading, geomagnetic declination from the scan origin, and a recent Viro camera pose. It needs at least three compatible pairs spanning 150 ms. Once acquired, the north offset stays fixed in the native frame and the compass listener stops. Native tracking loss hides the cards until a valid pose returns. A replacement frame acquires heading again. GPS stays separate and must qualify for every rescan. Nearby translation writes run at most every 100 ms and ignore movement under 2 cm since the last write. [Heading alignment](../src/features/destination-ar/nearby-mode.ts) · [Native layer](../src/features/destination-ar/nearby-viro-layer.tsx)

## Diagnose a field stall

| What you observe | What to investigate before changing a value |
| --- | --- |
| Accuracy exceeds 50 m or age exceeds 10 s at a known interior stop | Confirm Android precise location, services, continuous watcher health and sample cadence. Compare an open-sky point with the intended approach. Consider the accuracy ceiling or age only after observing stable, usable inside fixes and checking false unlocks outside. |
| Accuracy is good, but the intended entrance is consistently outside | Verify the entrance landmark, approved GeoJSON and public approach guidance. Record the mismatch for owner review. Preserve the polygon as admission authority. |
| Inside count repeatedly returns to zero | Compare boundary distance, actual sample timestamps, jumps and stale periods. Move farther inside to isolate boundary jitter. Revisit the 3 s run and cadence only after distinguishing those causes. |
| Eligible but Start AR fails, or the Passport does not advance | Check content readiness, the 30 s handoff, camera permission, native startup and tracking-ready. A GPS threshold change cannot fix a native tracking failure. |
| Entrance notice misses while verified AR works | Check opt-in, the entrance point and the 20 m approach rule. Tune the entrance threshold independently from the polygon after confirming the actual arrival path. |
| Scan works but cards are missing | Check list count, the camera-heading message, tracking state, and whether the target is near another place’s bearing. Hold the phone upright by a textured scene and turn slowly. Use results when heading is unavailable. |
| Walking route preview works but progress stalls | Check continuous sample accuracy, narrow or parallel routes, and the match versus arrival rules. Test a simple route before adjusting the walking corridor. |

## Compare AR with Android screen recording

Use one signed development APK for both runs. Start Metro with
`EXPO_NO_METRO_LAZY=1 EXPO_PUBLIC_VIRO_SPIKE=0 npx expo start --dev-client --no-dev --minify` and
use `adb reverse tcp:8081 tcp:8081` for USB. Restart Metro with
`EXPO_PUBLIC_AR_MSAA=0` to force multisampling off or
`EXPO_PUBLIC_AR_MSAA=1` to force it on, then reopen the scene. Leave the
variable unset for the shipping baseline. The pinned Android renderer
configuration initializes multisampling off. Its React Native bridge
separately declares a prop-reset default of true.

Repeat the same pan, reader open and page change, and Nearby scan and turn
at the same display mode and recording resolution. Capture three 30-second
runs per condition with Android's screen recorder off and on. Let the device
return to comparable thermal status between runs. Compare the median of the
run-level 95th-percentile present intervals and the fraction of long frames on
the Viro SurfaceView. Use SurfaceFlinger layer timestamps plus a Perfetto trace
for CPU scheduling, compositor and encoder activity. Window FrameTimeline
metrics supplement the AR surface timing. Check `VIO frequency low` in logcat
and inspect panel edges, text and touch in both configurations. Record
unavailable trace counters as missing measurements. [ARCore performance](https://developers.google.com/ar/develop/performance) · [Perfetto FrameTimeline](https://perfetto.dev/docs/data-sources/frametimeline)

## Open the browser preview

From the checkout, run `npm run preview:ar-nearby` and open the localhost URL it prints. Use **Current** to see the earlier layout and **Proposed** to compare the approved Android list layout or adjust the cards. The preview opens in **Proposed**, where **View results** keeps **Return to AR** at the bottom while you scroll. To study priority, switch to **Current**, select **Clustered bearings**, and use **Show card in AR** on the sixth result to see it gain a lane. Change the scenario to **Expired results** while a detail is open to test recovery.

Edit bearings and distances directly in **Place placement**. **Download settings** saves the synthetic fixture geometry, lighting, and layout controls locally. Import that file to reproduce changes in another browser on the same checkout. **Reset to app defaults** restores the geometry controls and current fixture’s original positions. Browser perspective, text clipping and sensor states are approximations for reviewing layout. Device checks establish actual Viro rendering, tracking, compass alignment and touch.
