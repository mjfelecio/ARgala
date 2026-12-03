import { nativeUi, withHeroUI } from '@/test/native-ui';
import * as React from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { QueryClient, QueryClientProvider, notifyManager } from '@tanstack/react-query';
import { createInstance, type i18n } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { router } from 'expo-router';
import { useDeviceLocation } from '@/features/location/use-device-location';
import { EdgeRequestError } from '@/lib/edge-error';
import { queryClient } from '@/lib/query';
import { localizationOptions } from '@/i18n/options';
import type { Place } from '@/features/places/service';
import { createRoutePreviewIntent, claimRoutePreviewIntent } from './route-preview-intent';
import { routeService, type WalkingRoute } from './service';
import RoutePreviewScreen from './route-preview-screen';
import MapScreen from '@/features/map/map-screen';
import { placeSelectionOptions, setPlaceSelection } from '@/features/places/selection';
import { routeSheetGeometry } from '@/features/map/sheet-geometry';

const controls = vi.hoisted(() => ({ token: undefined as unknown, home: false, mapParams: {} as { placeId?: string; featuredDestinationId?: string }, active: true, focused: true, mapsConfigured: true, signedIn: true, language: 'en' as 'en' | 'ko' | 'ja', fit: vi.fn(), animate: vi.fn(), retry: vi.fn(), canBack: true,
  location: { watcherSample: null as { position: { latitude: number; longitude: number }; accuracy: number; timestamp: number } | null, status: 'ready', watcherStatus: 'ready', errorCode: null as string | null, position: { latitude: 38.5, longitude: -120.2 } as { latitude: number; longitude: number } | null, positionTimestamp: Date.now(), watcherTimestamp: Date.now(), accuracy: 8, canAskAgain: true } }));
vi.mock('expo-router', () => ({ useLocalSearchParams: () => controls.home ? controls.mapParams : { token: controls.token }, useIsFocused: () => controls.focused,
  router: { back: vi.fn(), canGoBack: () => controls.canBack, push: vi.fn(), navigate: vi.fn(), dismissTo: vi.fn(), setParams: vi.fn() } }));
vi.mock('expo-constants', () => ({ default: { get expoConfig() { return { extra: { mapsConfigured: controls.mapsConfigured } }; } } }));
vi.mock('@/features/auth/provider', () => ({ useAuth: () => ({ session: controls.signedIn ? { user: { id: 'test-account' } } : null }) }));
vi.mock('@/features/settings/provider', () => ({ useSettings: () => ({ language: controls.language, activationRadiusMeters: 100 }) }));
vi.mock('@/features/location/use-device-location', () => ({ useDeviceLocation: vi.fn(() => ({ ...controls.location, sampleReceivedAt: Date.now(), retry: controls.retry })) }));
vi.mock('@/lib/use-app-active', () => ({ useAppActive: () => controls.active }));
vi.mock('@/features/places/service', () => ({ placesService: { details: vi.fn(), nearby: vi.fn(), search: vi.fn() } }));
vi.mock('./service', () => ({ routeService: { walking: vi.fn(), preview: vi.fn() } }));
vi.mock('react-native-maps', async () => {
  const { createElement, forwardRef, useImperativeHandle } = await import('react');
  return { default: forwardRef((props: Record<string, unknown>, ref) => { useImperativeHandle(ref, () => ({ fitToCoordinates: controls.fit, animateToRegion: controls.animate })); return createElement('map', props); }),
    Marker: 'marker', Polyline: 'polyline', Circle: 'circle', Callout: 'callout', PROVIDER_GOOGLE: 'google' };
});
const place: Place = { id: 'google:north', providerId: 'north', provider: 'google', name: 'Real destination', address: 'Returned address', coordinates: { latitude: 43.252, longitude: -126.453 }, attributions: [{ name: 'Returned credit', uri: 'https://example.com/credit' }] };
const origin = { latitude: 38.5, longitude: -120.2 };
const route: WalkingRoute = { distanceMeters: 867, durationSeconds: 301, encodedPolyline: '_p~iF~ps|U_ulLnnqC_mqNvxq`@', warnings: ['Actual provider warning'] };
const coordinates = [origin, { latitude: 40.7, longitude: -120.95 }, place.coordinates];
let tree: ReactTestRenderer | undefined; let client: QueryClient; let translations: i18n;
function render() { return <I18nextProvider i18n={translations}><QueryClientProvider client={client}>{withHeroUI(controls.home ? <MapScreen /> : <RoutePreviewScreen />)}</QueryClientProvider></I18nextProvider>; }
async function mount() { await act(async () => { tree = create(render()); }); }
async function update() { await act(async () => { tree!.update(render()); }); }
function output() { return JSON.stringify(tree!.toJSON()); }
function button(key: string) { return tree!.root.findAllByType('button').find(b => b.props.accessibilityLabel === translations.t(key)); }
async function press(key: string) { if (['directions.map','directions.details'].includes(key) && !button(key)) await expand(); const b = button(key); expect(b, key).toBeDefined(); expect(b!.props.disabled).not.toBe(true); await act(async () => { b!.props.onPress(); }); }
function handoff(existing = true, target = place) { controls.token = createRoutePreviewIntent(client, target, existing ? { origin, destination: target.coordinates, route } : undefined, existing ? 'map' : 'details', controls.language); }
async function nativeLayout(width: number) { await act(async()=>{
 const map=tree!.root.findByType('map');map.props.onLayout({nativeEvent:{layout:{width,height:map.props.style.height}}});
}); }
async function sceneLayout(width: number,height: number) {
 await act(async()=>tree!.root.findByProps({testID:'route-preview-scene'}).props.onLayout({nativeEvent:{layout:{width,height}}}));
 await nativeLayout(width);
}
async function layout() { await act(async () => {
  tree!.root.findByProps({testID:'route-preview-scene'}).props.onLayout({ nativeEvent: { layout: { width: 360, height: 720 } } });
  tree!.root.findByProps({ testID: 'route-preview-header' }).props.onLayout({ nativeEvent: { layout: { height: 88 } } });
}); await nativeLayout(360); }
async function expand() { if (button('directions.showJourney')) await press('directions.showJourney'); }
beforeEach(async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, __DEV__: false }); vi.clearAllMocks(); vi.spyOn(Date, 'now').mockReturnValue(1800000000000);
  Object.assign(controls, { token: undefined, home: false, mapParams: {}, active: true, focused: true, mapsConfigured: true, signedIn: true, language: 'en', canBack: true });
  Object.assign(controls.location, { watcherSample: null, status: 'ready', watcherStatus: 'ready', errorCode: null, position: origin, positionTimestamp: Date.now(), watcherTimestamp: Date.now(), accuracy: 8 });
  vi.mocked(routeService.walking).mockReset().mockResolvedValue(route); nativeUi.openURL.mockReset().mockResolvedValue(undefined);
  client = new QueryClient({ defaultOptions: queryClient.getDefaultOptions() }); notifyManager.setScheduler(cb => cb());
  translations = createInstance(); await translations.use(initReactI18next).init({ ...localizationOptions, lng: 'en', react: { useSuspense: false } });
  const original = console.error; vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => { if (!String(args[0]).startsWith('react-test-renderer is deprecated')) original(...args); });
});
afterEach(async () => { await act(async () => tree?.unmount()); tree = undefined; nativeUi.fontScale=1; client.clear(); notifyManager.setScheduler(cb => setTimeout(cb, 0)); vi.restoreAllMocks(); });
it.each([undefined, '', 'unknown', ['bad']])('never requests a route from bare or invalid entry %j', async token => {
  controls.token = token; await mount(); expect(routeService.walking).not.toHaveBeenCalled(); expect(output()).toContain(translations.t('directions.unavailable')); expect(tree!.root.findAllByType('polyline')).toHaveLength(0);
});
it('keeps a Guest route intent unclaimed and starts no route sensors or requests', async () => {
  controls.signedIn = false;
  handoff(false);
  await mount();
  expect(output()).toContain(translations.t('service.signInDirections'));
  expect(useDeviceLocation).not.toHaveBeenCalled();
  expect(routeService.walking).not.toHaveBeenCalled();
  expect(routeService.preview).not.toHaveBeenCalled();
  expect(claimRoutePreviewIntent(client, controls.token)?.place).toEqual(place);
});
it.each(['focused', 'active'] as const)('disables native route-map location while %s ownership is absent', async lifecycle => {
  handoff(); await mount();
  const map = tree!.root.findByType('map');
  expect(map.props.showsUserLocation).toBe(true);
  controls[lifecycle] = false; await update();
  expect(tree!.root.findByType('map')).toBe(map);
  expect(map.props.showsUserLocation).toBe(false);
  expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
  controls[lifecycle] = true; await update();
  expect(map.props.showsUserLocation).toBe(true);
  expect(routeService.walking).not.toHaveBeenCalled();
});
it('renders the exact existing route, captured origin, destination and real warnings without requesting', async () => {
  handoff(); controls.location.position = { latitude: 10, longitude: 124 }; await mount(); await expand();
  expect(routeService.walking).not.toHaveBeenCalled(); expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
  expect(tree!.root.findAllByType('marker').find(m => m.props.title === translations.t('directions.origin'))!.props.coordinate).toEqual(origin);
  const target = tree!.root.findAllByType('marker').find(m => m.props.title === place.name)!; expect(target.props.coordinate).toEqual(place.coordinates);
  expect(tree!.root.findByType('polyline').props.strokeColor).toBeDefined(); expect(target.props.pinColor).toBeDefined();
  expect(output()).toContain(translations.t('map.routeSummary', { meters: 867, minutes: 6 })); expect(output()).toContain('Actual provider warning'); expect(output()).toContain(place.address);
  expect(output()).toContain(translations.t('map.walkingCaution')); expect(output()).toContain('Returned credit');
});

it('discloses journey and route information with the sheet while keeping metrics and credits compact', async () => {
  handoff(); await mount();
  expect(output()).not.toContain(translations.t('directions.snapshot'));
  expect(output()).toContain(translations.t('directions.estimated'));
  await expand();
  expect(output()).toContain(translations.t('directions.journey'));
  expect(output()).toContain(translations.t('directions.information'));
  expect(output()).toContain(translations.t('directions.originDescription'));
  expect(output()).toContain(translations.t('directions.snapshot'));
  expect(output()).toContain('Actual provider warning');
  await press('directions.hideJourney');
  expect(output()).not.toContain(translations.t('directions.snapshot'));
  expect(output()).toContain('Returned credit'); expect(routeService.walking).not.toHaveBeenCalled();
});
it('withholds native padding and fitting until this map instance is ready and measures its dock', async () => {
  handoff(); await mount(); await layout(); expect(tree!.root.findByType('map').props).not.toHaveProperty('mapPadding'); expect(controls.fit).not.toHaveBeenCalled();
  await act(async () => { tree!.root.findByType('map').props.onMapReady(); });
  expect(tree!.root.findByType('map').props.mapPadding.bottom).toBe(24); expect(controls.fit).toHaveBeenCalledWith(coordinates, expect.any(Object));
  controls.fit.mockClear(); controls.location.position = { latitude: 10, longitude: 124 }; await update(); expect(controls.fit).not.toHaveBeenCalled();
  await press('directions.fit'); expect(controls.fit).toHaveBeenCalledOnce(); await press('directions.recenter'); expect(controls.animate).toHaveBeenCalledWith(expect.objectContaining(controls.location.position), expect.any(Number));
});
it('starts explicitly, trims actual GPS progress locally, keeps Fit stable and restores the full route on Stop', async () => {
  const target = { ...place, coordinates: { latitude: 38.5, longitude: -120.1977 } };
  const walkingRoute = { ...route, encodedPolyline: '_p~iF~ps|U?gE?gE', distanceMeters: 200 };
  controls.token = createRoutePreviewIntent(client,target, { origin, destination:target.coordinates,route:walkingRoute }, 'map','en');
  await mount(); await layout(); await act(async () => tree!.root.findByType('map').props.onMapReady());
  const original = tree!.root.findByType('polyline').props.coordinates;
  const fitCount = controls.fit.mock.calls.length;
  await press('directions.followWalk');
  expect(output()).toContain(translations.t('directions.navigationUncertainShort'));
  for (const longitude of [-120.19995,-120.1998]) {
    vi.mocked(Date.now).mockReturnValue(Date.now()+6000);
    Object.assign(controls.location,{position:{latitude:38.5,longitude},positionTimestamp:Date.now(),watcherTimestamp:Date.now()}); await update();
  }
  expect(output()).toContain(translations.t('directions.navigationNavigating'));
  expect(output()).not.toContain(translations.t('directions.estimated'));
  expect(tree!.root.findByType('polyline').props.coordinates[0].longitude).toBeCloseTo(-120.1998,5);
  expect(controls.fit).toHaveBeenCalledTimes(fitCount);
  await press('directions.fit'); expect(controls.fit).toHaveBeenLastCalledWith(original, expect.any(Object));
  const { focusManager, onlineManager } = await import('@tanstack/react-query');
  for (const key of ['active','focused'] as const) {
    controls[key]=false;await update();expect(output()).toContain(translations.t('directions.navigationUncertainShort'));
    controls[key]=true;await update();
    vi.mocked(Date.now).mockReturnValue(Date.now()+3000);
    Object.assign(controls.location,{positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();
  }
  await act(async()=>{await translations.changeLanguage('ja');controls.language='ja';await client.invalidateQueries();focusManager.setFocused(false);focusManager.setFocused(true);onlineManager.setOnline(false);onlineManager.setOnline(true);});
  await update();expect(routeService.walking).not.toHaveBeenCalled();
  await press('directions.stopNavigation');
  expect(tree!.root.findByType('polyline').props.coordinates).toEqual(original);
  expect(output()).toContain(translations.t('directions.estimated'));expect(routeService.walking).not.toHaveBeenCalled();
});
it.each(['en','ko','ja'] as const)('renders real %s navigation quality, expiry, off-route and arrival feedback without new requests', async language => {
  await translations.changeLanguage(language);controls.language=language;
  const target={...place,coordinates:{latitude:38.5,longitude:-120.198}};
  const navigationRoute={...route,encodedPolyline:'_p~iF~ps|U?gE?gE'};
  controls.token=createRoutePreviewIntent(client,target,{origin,destination:target.coordinates,route:navigationRoute},'map',language);
  controls.location.accuracy=40;await mount();expect(button('directions.followWalk')).toBeUndefined();expect(output()).toContain(translations.t('directions.navigationNeedsLocation'));
  controls.location.accuracy=5;await update();await press('directions.followWalk');
  for(const [north,seconds] of [[.00015,10],[.0003,10],[.00045,10],[.00048,3]]){
    vi.mocked(Date.now).mockReturnValue(Date.now()+seconds*1000);
    Object.assign(controls.location,{position:{latitude:38.5+north,longitude:-120.2},positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();
  }
  expect(output()).toContain(translations.t('directions.navigationOffRouteShort'));await expand();expect(output()).toContain(translations.t('directions.navigationOffRouteDetail'));
  expect(output()).not.toContain('directions.');await press('directions.stopNavigation');
  vi.mocked(Date.now).mockReturnValue(Date.now()+120000);
  Object.assign(controls.location,{position:{latitude:38.5,longitude:-120.1982},positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();await press('directions.followWalk');
  for(const longitude of [-120.19812,-120.19805]){
    vi.mocked(Date.now).mockReturnValue(Date.now()+3000);
    Object.assign(controls.location,{position:{latitude:38.5,longitude},positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();
  }
  expect(output()).toContain(translations.t('directions.navigationArrived'));expect(output()).toContain(translations.t('directions.navigationArrival'));
  expect(tree!.root.findAllByType('polyline')).toHaveLength(0);await press('directions.returnToPreview');expect(tree!.root.findAllByType('polyline')).toHaveLength(1);
  expect(routeService.walking).not.toHaveBeenCalled();
});
it('returns ordinary places to Explore with their selection without a second Details action or provider work', async () => {
  handoff(); await mount(); await expand();
  expect(button('directions.details')).toBeUndefined();
  await press('directions.map'); expect(router.dismissTo).toHaveBeenCalledWith({ pathname: '/', params: { placeId: place.providerId } });
  expect(client.getQueryData(placeSelectionOptions(place.providerId).queryKey)).toEqual(place);
  await press('directions.back'); expect(router.back).toHaveBeenCalledOnce(); expect(routeService.walking).not.toHaveBeenCalled();
});
it('shows honest Maps configuration guidance without spending quota', async () => {
  controls.mapsConfigured = false; handoff(false); await mount(); expect(output()).toContain(translations.t('map.missingKey')); expect(routeService.walking).not.toHaveBeenCalled();
});
it('retains its Google selection until Explore mounts after a navigation delay without renewing the handoff', async () => {
  const { placesService } = await import('@/features/places/service');
  handoff(); await mount(); await press('directions.map');
  const updatedAt = client.getQueryState(placeSelectionOptions(place.providerId).queryKey)!.dataUpdatedAt;
  await act(async () => { tree!.unmount(); }); tree = undefined;
  await new Promise(resolve => setTimeout(resolve, 10));
  vi.mocked(Date.now).mockReturnValue(Date.now() + 10);
  controls.home = true; controls.mapParams = { placeId: place.providerId }; await mount();
  expect(output()).toContain(place.name);
  expect(client.getQueryData(placeSelectionOptions(place.providerId).queryKey)).toEqual(place);
  expect(client.getQueryState(placeSelectionOptions(place.providerId).queryKey)!.dataUpdatedAt).toBe(updatedAt);
  expect(placesService.details).not.toHaveBeenCalled(); expect(placesService.nearby).not.toHaveBeenCalled();
  expect(routeService.walking).not.toHaveBeenCalled();
});
it('spends one intent only when delayed foreground GPS becomes fresh, with no repeat on lifecycle or locale changes', async () => {
  const { focusManager, onlineManager } = await import('@tanstack/react-query');
  handoff(false); controls.location.status = 'loading'; controls.location.position = null; await mount(); expect(routeService.walking).not.toHaveBeenCalled();
  Object.assign(controls.location, { watcherSample: null, status: 'ready', position: origin, positionTimestamp: Date.now(), watcherTimestamp: Date.now() }); await update();
  expect(routeService.walking).toHaveBeenCalledExactlyOnceWith({ origin, destination: place.coordinates, language: 'en' });
  controls.active = false; controls.focused = false; await update(); controls.active = true; controls.focused = true; await update();
  await act(async () => { await translations.changeLanguage('ja'); controls.language = 'ja'; await client.invalidateQueries(); focusManager.setFocused(false); focusManager.setFocused(true); onlineManager.setOnline(false); onlineManager.setOnline(true); });
  await update(); await act(async () => { tree!.unmount(); }); await mount();
  expect(routeService.walking).toHaveBeenCalledTimes(1); expect(output()).toContain(place.name); expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
});
it.each(['stale-position', 'stale-watcher', 'watcher-error', 'denied', 'disabled', 'timeout', 'inaccurate', 'unknown-accuracy'])('does not spend quota with %s GPS', async failure => {
  handoff(false);
  if (failure === 'stale-position') controls.location.positionTimestamp = Date.now() - 60000;
  if (failure === 'stale-watcher') controls.location.watcherTimestamp = Date.now() - 60000;
  if (failure === 'watcher-error') controls.location.watcherStatus = 'error';
  if (failure === 'denied' || failure === 'disabled') controls.location.status = failure;
  if (failure === 'timeout') { controls.location.status = 'error'; controls.location.errorCode = 'timeout'; }
  if (failure === 'inaccurate') controls.location.accuracy = 1000;
  if (failure === 'unknown-accuracy') controls.location.accuracy = Number.NaN;
  await mount(); expect(routeService.walking).not.toHaveBeenCalled(); expect(tree!.root.findAllByType('polyline')).toHaveLength(0); expect(button('location.retry')).toBeDefined();
});
it('does not use the previous foreground owner’s retained fix on resume', async () => {
  handoff(false); controls.active = false; await mount();
  const oldTime = controls.location.watcherTimestamp;
  vi.spyOn(Date, 'now').mockReturnValue(oldTime + 1000); controls.active = true; await update(); expect(routeService.walking).not.toHaveBeenCalled();
  Object.assign(controls.location, { watcherTimestamp: oldTime + 1000, positionTimestamp: oldTime + 1000 }); await update(); expect(routeService.walking).toHaveBeenCalledOnce();
});
it('requires a new explicit retry after error and guards rapid double retry', async () => {
  vi.mocked(routeService.walking).mockRejectedValueOnce(new Error('Private provider diagnostic')); handoff(false); await mount(); expect(routeService.walking).toHaveBeenCalledOnce();
  expect(output()).toContain(translations.t('service.failed')); expect(output()).not.toContain('Private provider diagnostic');
  controls.active = false; await update(); controls.active = true; await update(); await act(async () => { await client.invalidateQueries(); }); expect(routeService.walking).toHaveBeenCalledOnce();
  const retry = button('directions.retry')!; expect(retry).toBeDefined(); await act(async () => { retry.props.onPress(); retry.props.onPress(); }); expect(routeService.walking).toHaveBeenCalledTimes(2); expect(output()).toContain(place.name);
});
it('never re-arms a waiting intent after remount; an explicit retry creates new intent', async () => {
  handoff(false); controls.location.status = 'loading'; await mount(); await act(async () => { tree!.unmount(); });
  controls.location.status = 'ready'; await mount(); expect(routeService.walking).not.toHaveBeenCalled(); expect(output()).not.toContain(translations.t('directions.waiting')); expect(button('location.retry')).toBeUndefined(); await press('directions.retry'); expect(routeService.walking).toHaveBeenCalledOnce();
});
it('revokes waiting authorization and ignores late paid results after QueryClient auth clear', async () => {
  handoff(false); controls.location.status = 'loading'; await mount(); await act(async () => { client.clear(); }); controls.location.status = 'ready'; await update(); expect(routeService.walking).not.toHaveBeenCalled();
  handoff(false); await act(async () => { tree!.unmount(); }); const pending = Promise.withResolvers<WalkingRoute>(); vi.mocked(routeService.walking).mockReturnValue(pending.promise); await mount(); expect(routeService.walking).toHaveBeenCalledOnce();
  await act(async () => { client.clear(); pending.resolve(route); }); expect(client.getQueryCache().getAll().every(q => !q.state.data)).toBe(true);
});
it('bounds waiting intent lifetime and never spends an expired lease', async () => {
  handoff(false); controls.location.status = 'loading'; await mount();
  vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 120001); controls.location.status = 'ready'; controls.location.positionTimestamp = Date.now(); controls.location.watcherTimestamp = Date.now(); await update(); expect(routeService.walking).not.toHaveBeenCalled(); expect(output()).toContain(translations.t('directions.unavailable')); expect(button('location.retry')).toBeUndefined(); expect(output()).not.toContain(translations.t('directions.waiting'));
});
it.each(['ROUTE_UNAVAILABLE', 'RATE_LIMITED', 'UNAUTHORIZED', 'UPSTREAM_INVALID', 'FUTURE', null])('translates %s along the real error-to-UI path and recovers explicitly', async code => {
  const { EdgeRequestError } = await import('@/lib/edge-error'); const { edgeErrorMessageKey } = await import('@/lib/edge-error');
  const failure = code ? new EdgeRequestError(code) : new Error('Private route diagnostic'); vi.mocked(routeService.walking).mockRejectedValueOnce(failure); handoff(false); await mount();
  for (const language of ['en', 'ko', 'ja']) {
    await act(async () => { await translations.changeLanguage(language); }); expect(output()).toContain(translations.t(edgeErrorMessageKey(failure))); expect(output()).not.toContain(failure.message);
  }
  await press('directions.retry'); expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates); expect(routeService.walking).toHaveBeenCalledTimes(2);
});
it.each(['?', '??', 'malformed'])('rejects invalid/degenerate returned polyline %s without inventing a route', async encodedPolyline => {
  vi.mocked(routeService.walking).mockResolvedValue({ ...route, encodedPolyline }); handoff(false); await mount(); expect(routeService.walking).toHaveBeenCalledOnce(); expect(tree!.root.findAllByType('polyline')).toHaveLength(0); expect(output()).toContain(translations.t('service.unavailable')); expect(button('directions.retry')).toBeDefined();
});

it('connects the real Explore sheet Directions action through one intent to a single delayed-GPS preview request', async () => {
  const { placesService } = await import('@/features/places/service');
  const { focusManager, onlineManager } = await import('@tanstack/react-query');
  controls.home = true; controls.mapParams = { placeId: place.providerId };
  Object.assign(controls.location, { status: 'loading', position: null });
  setPlaceSelection(client, place);
  const selectedAt = client.getQueryState(placeSelectionOptions(place.providerId).queryKey)!.dataUpdatedAt;
  vi.mocked(router.push).mockImplementationOnce(href => { if (typeof href !== 'string' && href.params && 'token' in href.params) controls.token = href.params.token; });
  await mount();
  await act(async () => tree!.root.findByProps({ testID: 'home-map-scene' }).props.onLayout({ nativeEvent: { layout: { width: 360, height: 720 } } }));
  await act(async () => tree!.root.findByType('map').props.onMapReady());
  expect(output()).toContain(place.name);
  expect(placesService.details).not.toHaveBeenCalled(); expect(placesService.nearby).not.toHaveBeenCalled();
  expect(routeService.walking).not.toHaveBeenCalled();
  await act(async () => { const action = button('placeDetails.directions')!; action.props.onPress(); action.props.onPress(); });
  expect(router.push).toHaveBeenCalledExactlyOnceWith({ pathname: '/directions', params: { token: expect.any(String) } });
  expect(client.getQueryData(['route-preview-intent', controls.token])).toMatchObject({ place, source: 'map', language: 'en' });
  controls.home = false; await update();
  expect(claimRoutePreviewIntent(client, controls.token)).toBeNull();
  expect(routeService.walking).not.toHaveBeenCalled();
  Object.assign(controls.location, { status: 'ready', position: origin, positionTimestamp: Date.now(), watcherTimestamp: Date.now() });
  await update();
  expect(routeService.walking).toHaveBeenCalledExactlyOnceWith({ origin, destination: place.coordinates, language: 'en' });
  expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
  controls.active = false; controls.focused = false; await update();
  controls.active = true; controls.focused = true; await update();
  await act(async () => { await translations.changeLanguage('ja'); controls.language = 'ja'; await client.invalidateQueries(); focusManager.setFocused(false); focusManager.setFocused(true); onlineManager.setOnline(false); onlineManager.setOnline(true); });
  await update(); await act(async () => { tree!.unmount(); }); tree = undefined; await mount();
  expect(routeService.walking).toHaveBeenCalledTimes(1);
  expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
  expect(client.getQueryState(placeSelectionOptions(place.providerId).queryKey)!.dataUpdatedAt).toBe(selectedAt);
  expect(placesService.details).not.toHaveBeenCalled(); expect(placesService.nearby).not.toHaveBeenCalled();
});
it('shows map loading until native readiness and resets readiness for a new intent/map instance', async () => {
  handoff(); await mount(); expect(output()).toContain(translations.t('map.loading')); await layout();
  await act(async () => { tree!.root.findByType('map').props.onMapReady(); }); expect(output()).not.toContain(translations.t('map.loading'));
  handoff(); await update(); expect(tree!.root.findByType('map').props).not.toHaveProperty('mapPadding'); expect(output()).toContain(translations.t('map.loading'));
});
it.each(['en', 'ko', 'ja'] as const)('renders actual %s resources, long names, no address and scrollable short-height geometry without fabricated metadata', async language => {
  controls.language = language; await translations.changeLanguage(language);
  const target = { ...place, name: 'A long destination 日本語 한국어 '.repeat(15), address: undefined }; handoff(true, target); await mount(); await expand();
  expect(output()).toContain(target.name); expect(output()).not.toContain(place.address); expect(output()).toContain(translations.t('directions.title')); expect(output()).toContain(translations.t('directions.snapshot'));
  expect(output()).toContain('Returned credit'); expect(output()).not.toContain('Flat Terrain'); expect(output()).toContain(translations.t('directions.startNavigation')); expect(output()).not.toContain('directions.');
  expect(tree!.root.findAllByType('text').some(n => n.props.children === target.name && n.props.numberOfLines === undefined)).toBe(true);
  expect(tree!.root.findByType('safe-area' as React.ElementType).props.edges).toEqual(['left', 'right']);
  await act(async () => {
    tree!.root.findByProps({testID:'route-preview-scene'}).props.onLayout({ nativeEvent: { layout: { width: 640, height: 240 } } });
    tree!.root.findByProps({ testID: 'route-preview-header' }).props.onLayout({ nativeEvent: { layout: { height: 88 } } });
    tree!.root.findByType('map').props.onMapReady();
  });
  await nativeLayout(640);
  expect(tree!.root.findByType('dialog').props.snapPoints.every((height:number)=>height<=88)).toBe(true); expect(tree!.root.findByType('map').props.mapPadding.bottom).toBe(24);
  expect(tree!.root.findAllByType('section' as React.ElementType)).toHaveLength(1); expect(controls.fit).toHaveBeenCalled(); expect(routeService.walking).not.toHaveBeenCalled();
});
it('has a working Back fallback and real attribution link with sanitized link failures', async () => {
  controls.canBack = false; handoff(); await mount(); await press('directions.back'); expect(router.dismissTo).toHaveBeenCalledWith({ pathname: '/', params: { placeId: place.providerId } });
  const credit = tree!.root.findAllByType('text').find(n => n.props.children === 'Returned credit')!;
  await act(async () => { credit.props.onPress(); }); expect(nativeUi.openURL).toHaveBeenCalledWith('https://example.com/credit');
  nativeUi.openURL.mockRejectedValue(new Error('Private link diagnostic')); await act(async () => { credit.props.onPress(); }); expect(nativeUi.alert).toHaveBeenLastCalledWith(translations.t('map.linkFailed'));
});
it('keeps a pending request stable through remount and never duplicates it', async () => {
  const pending = Promise.withResolvers<WalkingRoute>(); vi.mocked(routeService.walking).mockReturnValue(pending.promise); handoff(false); await mount(); expect(output()).toContain(translations.t('map.routeLoading'));
  await act(async () => { tree!.unmount(); }); await mount(); expect(routeService.walking).toHaveBeenCalledOnce();
  await act(async () => { pending.resolve(route); }); expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates); expect(routeService.walking).toHaveBeenCalledOnce();
});
it('handles a synchronous adapter failure through the localized error path', async () => {
  vi.mocked(routeService.walking).mockImplementationOnce(() => { throw new Error('Private adapter diagnostic'); }); handoff(false); await mount();
  expect(output()).toContain(translations.t('service.failed')); expect(output()).not.toContain('Private adapter diagnostic'); await press('directions.retry'); expect(routeService.walking).toHaveBeenCalledTimes(2);
});
it('moves credit padding without refitting on drag or settlement and handles real resizing', async () => {
  handoff(); await mount(); await layout();
  await act(async()=>tree!.root.findByType('map').props.onMapReady());
  const fits=controls.fit.mock.calls.length;
  const dock=tree!.root.findByType('dialog');
  await act(async()=>{dock.props.animatedPosition.set(300);nativeUi.reactions.forEach(tick=>tick());});
  expect(tree!.root.findByType('map').props.mapPadding.bottom).toBe(100);
  expect(controls.fit).toHaveBeenCalledTimes(fits);
  await act(async()=>dock.props.onChange(1,720-dock.props.snapPoints[1]));
  expect(controls.fit).toHaveBeenCalledTimes(fits);
  await sceneLayout(640,240);
  const padding=tree!.root.findByType('map').props.mapPadding;
  expect(padding.top+padding.bottom).toBeLessThan(240);
  expect(tree!.root.findByType('dialog').props.snapPoints).toEqual([88]);
  expect(routeService.walking).not.toHaveBeenCalled();
});
it('rechecks wall-clock freshness at the paid-call boundary even before the periodic clock catches up', async () => {
  handoff(false); controls.location.status = 'loading'; await mount();
  vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 60000); controls.location.status = 'ready'; await update(); expect(routeService.walking).not.toHaveBeenCalled();
});
it('marks the submitted destination separately from later place metadata coordinates', async () => {
  controls.token = createRoutePreviewIntent(client, { ...place, coordinates: { latitude: 43.3, longitude: -126.5 } }, { origin, destination: place.coordinates, route });
  await mount(); expect(tree!.root.findAllByType('marker').find(m => m.props.title === place.name)!.props.coordinate).toEqual(place.coordinates); expect(routeService.walking).not.toHaveBeenCalled();
});
it('does not let an older waiting screen spend a replacement screen’s retry intent', async () => {
  handoff(false); controls.location.status = 'loading'; await mount(); const older = tree!;
  await mount(); await press('directions.retry'); await act(async () => { tree!.unmount(); }); tree = older;
  controls.location.status = 'ready'; await update(); expect(routeService.walking).not.toHaveBeenCalled();
  await press('directions.retry'); expect(routeService.walking).toHaveBeenCalledOnce();
});
it('returns curated routes to their catalog details and never hands a curated ID to Home Google selection', async () => {
 const curated: Place = { id: 'destination:D01', providerId: 'curated_D01', provider: 'curated', source: 'curated', name: 'Synthetic catalog subject', coordinates: place.coordinates, attributions: [] };
 handoff(true, curated); await mount();
 await press('directions.details'); expect(router.dismissTo).toHaveBeenLastCalledWith({ pathname: '/destinations/[destinationId]', params: { destinationId: 'D01' } });
 await press('directions.map'); expect(router.dismissTo).toHaveBeenLastCalledWith('/');
 expect(client.getQueryData(placeSelectionOptions(curated.providerId).queryKey)).toBeUndefined(); expect(routeService.walking).not.toHaveBeenCalled();
});
it('acquires one walking route to the approved curated entrance and does not repeat it after focus or language changes', async () => {
 const curated: Place = { id: 'destination:D01', providerId: 'curated_D01', provider: 'curated', source: 'curated', name: 'Synthetic catalog subject', coordinates: place.coordinates, attributions: [] };
 handoff(false, curated); await mount();
 expect(routeService.walking).toHaveBeenCalledExactlyOnceWith({ origin, destination: curated.coordinates, language: 'en' });
 controls.focused = false; controls.active = false; await update(); controls.focused = true; controls.active = true; await update();
 controls.language = 'ja'; await act(async () => { await translations.changeLanguage('ja'); }); await update(); expect(routeService.walking).toHaveBeenCalledOnce();
 await press('directions.details'); expect(router.dismissTo).toHaveBeenLastCalledWith({ pathname: '/destinations/[destinationId]', params: { destinationId: 'D01' } });
});

it('applies the shared light Clean Explorer map treatment without affecting its route', async()=>{
 handoff();await mount();
 const map=tree!.root.findByType('map');
 // Keep the reported userInterfaceStyle initial-prop crash path inactive.
 expect(map.props).not.toHaveProperty('userInterfaceStyle');
 expect(map.props.customMapStyle.some((style:{featureType?:string})=>style.featureType==='water')).toBe(true);
 expect(tree!.root.findByType('polyline').props.coordinates).toEqual(coordinates);
 expect(routeService.walking).not.toHaveBeenCalled();
});

it('uses a draggable compact dock and floats its header above an edge-to-edge map',async()=>{
 handoff();await mount();await layout();
 const dock=tree!.root.findByType('dialog');
 expect(dock.props.snapPoints).toHaveLength(2);
 expect(dock.props.snapPoints[0]).toBeGreaterThanOrEqual(272);
 expect(tree!.root.findByType('safe-area' as React.ElementType).props.edges).toEqual(['left','right']);
 expect(tree!.root.findByProps({testID:'route-preview-header'})).toBeDefined();
 expect(routeService.walking).not.toHaveBeenCalled();
});

it('reopens a completed preview from a new explicit action without another Routes request',async()=>{
 handoff(false);await mount();expect(routeService.walking).toHaveBeenCalledTimes(1);
 const original=tree!.root.findByType('polyline').props.coordinates;
 controls.token=createRoutePreviewIntent(client,place,undefined,'ar');await update();
 expect(tree!.root.findByType('polyline').props.coordinates).toEqual(original);
 expect(routeService.walking).toHaveBeenCalledTimes(1);
});

it('retains its route and native map through expansion, collapse and large-font one-detent geometry',async()=>{
 handoff();await mount();await layout();await act(async()=>tree!.root.findByType('map').props.onMapReady());
 const map=tree!.root.findByType('map');const polyline=tree!.root.findByType('polyline').props.coordinates;
 const writes=nativeUi.mutableValueWrites.length;
 await expand();await press('directions.hideJourney');await expand();
 expect(tree!.root.findByType('map')).toBe(map);
 expect(tree!.root.findByType('polyline').props.coordinates).toEqual(polyline);
 nativeUi.fontScale=2;
 await sceneLayout(640,240);
 expect(tree!.root.findByType('dialog').props.snapPoints).toEqual([88]);
 expect(nativeUi.mutableValueWrites.length).toBe(writes);
 expect(routeService.walking).not.toHaveBeenCalled();
 nativeUi.fontScale=1;
});

it('makes a new explicit request when only a different-language completed route is cached',async()=>{
 handoff(false);await mount();expect(routeService.walking).toHaveBeenCalledTimes(1);
 controls.language='ja';await act(async()=>{await translations.changeLanguage('ja');});await update();
 expect(routeService.walking).toHaveBeenCalledTimes(1);
 controls.token=createRoutePreviewIntent(client,place,undefined,'details','ja');await update();
 expect(routeService.walking).toHaveBeenCalledTimes(2);
 expect(routeService.walking).toHaveBeenLastCalledWith({origin,destination:place.coordinates,language:'ja'});
});

it('caches the language used after delayed GPS, rather than the intent creation language',async()=>{
 controls.location.status='loading';handoff(false);await mount();
 controls.language='ja';await act(async()=>{await translations.changeLanguage('ja');});await update();
 controls.location.status='ready';await update();
 expect(routeService.walking).toHaveBeenCalledExactlyOnceWith({origin,destination:place.coordinates,language:'ja'});
 controls.token=createRoutePreviewIntent(client,place,undefined,'ar','ja');await update();
 expect(routeService.walking).toHaveBeenCalledOnce();
});

it('leaves framing unchanged throughout an accessible toggle and native settlement',async()=>{
 handoff();await mount();await layout();await act(async()=>tree!.root.findByType('map').props.onMapReady());
 const dock=tree!.root.findByType('dialog');const start=dock.props.animatedPosition.get();
 const fits=controls.fit.mock.calls.length;
 await expand();
 expect(dock.props.index).toBe(1);
 expect(dock.props.animatedPosition.get()).toBe(start);
 expect(tree!.root.findByType('map').props.mapPadding.bottom).toBe(24);
 expect(controls.fit).toHaveBeenCalledTimes(fits);
 await act(async()=>{dock.props.animatedPosition.set(300);nativeUi.reactions.forEach(tick=>tick());});
 expect(tree!.root.findByType('map').props.mapPadding.bottom).toBe(100);
 expect(controls.fit).toHaveBeenCalledTimes(fits);
 await act(async()=>dock.props.onChange(1,720-dock.props.snapPoints[1]));
 expect(controls.fit).toHaveBeenCalledTimes(fits);
});

it('keeps its collapsed map height and zoom framing through both sheet detents',async()=>{
 handoff();await mount();await layout();await act(async()=>tree!.root.findByType('map').props.onMapReady());
 const scene=tree!.root.findByProps({testID:'route-preview-scene'});
 await act(async()=>scene.props.onLayout({nativeEvent:{layout:{width:360,height:720}}}));
 const map=tree!.root.findByType('map');const sheet=tree!.root.findByType('dialog');
 const height=Math.min(720,720-sheet.props.snapPoints[0]+24);expect(map.props.style.height).toBe(height);
 const fits=controls.fit.mock.calls.length;
 expect(sheet.props.containerLayoutState.get().height).toBe(720);
 await nativeLayout(360);expect(sheet.props.containerLayoutState.get().height).toBe(720);
 await expand();await act(async()=>sheet.props.onChange(1,720-sheet.props.snapPoints[1]));
 expect(map.props.style.height).toBe(height);expect(controls.fit).toHaveBeenCalledTimes(fits);
 await press('directions.hideJourney');await act(async()=>sheet.props.onChange(0,720-sheet.props.snapPoints[0]));
 expect(map.props.style.height).toBe(height);expect(controls.fit).toHaveBeenCalledTimes(fits);
 controls.focused=false;controls.active=false;await update();
 controls.focused=true;controls.active=true;await update();
 expect(tree!.root.findByType('map')).toBe(map);expect(map.props.style.height).toBe(height);
 expect(controls.fit).toHaveBeenCalledTimes(fits);
 await press('directions.fit');expect(controls.fit).toHaveBeenCalledTimes(fits+1);
 expect(routeService.walking).not.toHaveBeenCalled();
});

it('uses route-owned continuous samples for the hidden ACLC diagnostic without another route request', async () => {
 const { getDestination } = await import('@/features/destinations/catalog');
 const { destinationToRoutePlace } = await import('@/features/destinations/routing');
 Object.assign(globalThis, { __DEV__: true });
 vi.stubEnv('EXPO_PUBLIC_VIRO_SPIKE', '1');
 const pilot = getDestination('pilot-aclc')!; const target = destinationToRoutePlace(pilot)!;
 controls.token = createRoutePreviewIntent(client, target, { origin, destination: target.coordinates, route }, 'map', 'en', 'pilot-aclc');
 await mount();
 const startedAt = Date.now();
 for (const offset of [0, 3000, 6000]) {
   const timestamp = startedAt + offset; vi.mocked(Date.now).mockReturnValue(timestamp);
   controls.location.watcherSample = { position: pilot.center!, accuracy: 5, timestamp };
   await update();
 }
 expect(output()).toContain(translations.t('arrival.eligible'));
 expect(output()).toContain(translations.t('arrival.contentPending'));
 expect(button('arrival.launch')).toBeUndefined();
 await press('arrival.dismiss');
 expect(output()).not.toContain(translations.t('arrival.contentPending'));
 controls.focused = false; await update();
 expect(output()).not.toContain(translations.t('arrival.eligible'));
 expect(routeService.walking).not.toHaveBeenCalled();
 vi.unstubAllEnvs();
});

it('retains walking preview for legacy ACLC in release without exposing diagnostic arrival', async () => {
 const { getDestination } = await import('@/features/destinations/catalog');
 const { destinationToRoutePlace } = await import('@/features/destinations/routing');
 const pilot = getDestination('pilot-aclc')!;
 const target = destinationToRoutePlace(pilot)!;
 controls.token = createRoutePreviewIntent(client, target, { origin, destination: target.coordinates, route }, 'map', 'en', 'pilot-aclc');
 await mount();
 for (let reading = 0; reading < 3; reading++) {
   const timestamp = Date.now() + 3000;
   vi.mocked(Date.now).mockReturnValue(timestamp);
   controls.location.watcherSample = { position: pilot.center!, accuracy: 5, timestamp };
   await update();
 }
 expect(tree!.root.findAllByType('polyline')).toHaveLength(1);
 expect(tree!.root.findAllByProps({ testID: 'arrival-invitation' })).toHaveLength(0);
 expect(button('arrival.unlockStart')).toBeUndefined();
 expect(button('arrival.launch')).toBeUndefined();
 expect(routeService.walking).not.toHaveBeenCalled();
});

it.each(['Explore', 'Directions'] as const)('shows one approved unlock starting in %s and retains explicit inline entry in both screens', async firstScreen => {
  const { PortalHost } = await import('heroui-native/portal');
  const { Dialog } = await import('heroui-native/dialog');
  const { AdmissionContext } = await import('@/features/destination-ar/admission-context');
  const { ArAdmissionStore } = await import('@/features/destination-ar/admission-store');
  const content = await import('@/features/destination-content/context');
  const { getDestination } = await import('@/features/destinations/catalog');
  const { destinationToRoutePlace } = await import('@/features/destinations/routing');
  const { syntheticApprovedDestination, syntheticArrivalPoint, syntheticFeaturedGeofence } = await import('@/features/destinations/ar-geofence-fixtures');
  const featured = syntheticApprovedDestination();
  const lookup = (id: unknown) => id === featured.id ? featured : getDestination(id);
  const store = new ArAdmissionStore('owner', lookup, syntheticFeaturedGeofence);
  vi.spyOn(content, 'useDestinationLookup').mockReturnValue(lookup);
  controls.home = firstScreen === 'Explore';
  controls.mapParams = { featuredDestinationId: 'D01' };
  const target = destinationToRoutePlace(featured)!;
  controls.token = createRoutePreviewIntent(client, target, { origin, destination: target.coordinates, route }, 'map', 'en', 'D01');
  const view = () => <AdmissionContext.Provider value={store}><I18nextProvider i18n={translations}>
    <QueryClientProvider client={client}>{withHeroUI(<>{controls.home ? <MapScreen /> : <RoutePreviewScreen />}<PortalHost /></>)}</QueryClientProvider>
  </I18nextProvider></AdmissionContext.Provider>;
  const sample = async () => {
    const timestamp = Date.now() + 3000;
    vi.mocked(Date.now).mockReturnValue(timestamp);
    controls.location.watcherSample = { position: syntheticArrivalPoint, accuracy: 5, timestamp };
    await act(async () => tree!.update(view()));
  };
  await act(async () => { tree = create(view()); });
  await sample();
  expect(tree!.root.findAllByType(Dialog.Content)).toHaveLength(0);
  await sample();
  expect(tree!.root.findAllByType(Dialog.Content)).toHaveLength(1);
  expect(router.push).not.toHaveBeenCalled();
  await press('arrival.dismiss');
  expect(tree!.root.findAllByType(Dialog.Content)).toHaveLength(0);
  expect(button('arrival.unlockStart')).toBeDefined();

  controls.home = !controls.home;
  await act(async () => tree!.update(view()));
  await sample();
  await sample();
  expect(tree!.root.findAllByType(Dialog.Content)).toHaveLength(0);
  expect(button('arrival.unlockStart')).toBeDefined();
  const staleStart = button('arrival.unlockStart')!.props.onPress;
  vi.mocked(Date.now).mockReturnValue(Date.now() + 11000);
  await act(async () => staleStart());
  expect(router.push).not.toHaveBeenCalled();
  await sample();
  await sample();
  await press('arrival.unlockStart');
  const navigation = vi.mocked(router.push).mock.calls.at(-1)![0] as { pathname: string; params: { destinationId: 'D01'; entryToken: string } };
  expect(navigation.pathname).toBe('/destination-ar/[destinationId]');
  expect(store.take(navigation.params.entryToken, navigation.params.destinationId)?.identity.provenance).toBe('verified');
  expect(routeService.walking).not.toHaveBeenCalled();
});

it.each([
  ['en', 'Explore'], ['ja', 'Directions'], ['ko', 'Directions'],
] as const)('shows a consented %s entrance-only notice from %s without opening AR', async (language, firstScreen) => {
  const { AdmissionContext } = await import('@/features/destination-ar/admission-context');
  const { ArAdmissionStore } = await import('@/features/destination-ar/admission-store');
  const { EntranceArrivalContext } = await import('@/features/destinations/entrance-arrival-context');
  const { EntranceArrivalStore } = await import('@/features/destinations/entrance-arrival');
  const content = await import('@/features/destination-content/context');
  const { destinationSchema, getDestination } = await import('@/features/destinations/catalog');
  const { getBundledArGeofence, geofenceProximity } = await import('@/features/destinations/ar-geofences');
  const { destinationToRoutePlace } = await import('@/features/destinations/routing');
  const { syntheticApprovedDestination } = await import('@/features/destinations/ar-geofence-fixtures');
  const base = getDestination('D02')!;
  const approved = syntheticApprovedDestination();
  const featured = destinationSchema.parse({ ...base, ar: approved.ar, media: approved.media });
  const lookup = (id: unknown) => id === 'D02' ? featured : getDestination(id);
  vi.spyOn(content, 'useDestinationLookup').mockReturnValue(lookup);
  const admission = new ArAdmissionStore('owner', lookup);
  const entrance = new EntranceArrivalStore();
  const target = destinationToRoutePlace(featured)!;
  expect(geofenceProximity(getBundledArGeofence('D02')!, target.coordinates).contained).toBe(false);
  await translations.changeLanguage(language);
  controls.language = language;
  controls.home = firstScreen === 'Explore';
  controls.mapParams = { featuredDestinationId: 'D02' };
  controls.token = createRoutePreviewIntent(client, target, { origin, destination: target.coordinates, route }, 'map', language, 'D02');
  const view = () => <AdmissionContext.Provider value={admission}><EntranceArrivalContext.Provider value={entrance}>
    {render()}
  </EntranceArrivalContext.Provider></AdmissionContext.Provider>;
  const sample = async () => {
    const timestamp = Date.now() + 3000;
    vi.mocked(Date.now).mockReturnValue(timestamp);
    controls.location.watcherSample = { position: target.coordinates, accuracy: 5, timestamp };
    await act(async () => tree!.update(view()));
  };
  await act(async () => { tree = create(view()); });
  await sample();
  const card = tree!.root.findByProps({ testID: 'entrance-arrival-guidance' });
  expect(card.findAllByType('text').map(node => node.props.children)).toEqual(expect.arrayContaining([
    translations.t('arrival.entranceTitle'), translations.t('arrival.entranceStatus.checking'),
  ]));
  expect(button('arrival.entranceEnable')?.props.className).toContain('w-full');
  await sample();
  expect(output()).not.toContain(translations.t('arrival.entranceReached'));
  expect(translations.exists('arrival.entranceReached', { lng: language, fallbackLng: false })).toBe(true);
  await press('arrival.entranceEnable');
  expect(tree!.root.findAllByProps({ testID: 'entrance-arrival-banner' })).toHaveLength(0);
  const notice = tree!.root.findByProps({ testID: 'entrance-arrival-notice' });
  expect(notice.findAllByType('text').some(node =>
    node.props.accessibilityRole === 'header' && node.props.children === translations.t('arrival.entranceReached'))).toBe(true);
  expect(output()).toContain(translations.t('arrival.entranceGuide'));
  expect(button('arrival.unlockStart')).toBeUndefined();
  expect(admission.getSnapshot()?.eligible).toBe(false);
  expect(router.push).not.toHaveBeenCalled();
  const dismiss = button('arrival.entranceDismiss')!.props.onPress;
  controls.home = !controls.home;
  await act(async () => tree!.update(view()));
  await act(async () => dismiss());
  await sample();
  await sample();
  expect(output()).not.toContain(translations.t('arrival.entranceReached'));
  expect(output()).toContain(translations.t('arrival.entranceStatus.reached'));
  expect(button('arrival.entranceDisable')).toBeDefined();
  expect(routeService.walking).not.toHaveBeenCalled();
});

it('opens Google Maps with the displayed mode and captured destination without a new provider request', async () => {
 handoff(); await mount();
 await press('directions.startNavigation');
 const url = new URL(nativeUi.openURL.mock.calls[0][0]);
 expect(url.searchParams.get('travelmode')).toBe('walking');
 expect(url.searchParams.get('destination')).toBe(`${place.coordinates.latitude},${place.coordinates.longitude}`);
 expect(url.searchParams.has('origin')).toBe(false);
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});
it('keeps travel mode as a draft and calculates driving only after explicit preview', async () => {
 handoff(); await mount();
 await press('directions.driving');
 expect(routeService.preview).not.toHaveBeenCalled(); expect(router.setParams).not.toHaveBeenCalled();
 await press('directions.previewMode');
 const params = vi.mocked(router.setParams).mock.calls.at(-1)![0] as { token: string };
 controls.token = params.token;
 vi.mocked(routeService.preview).mockResolvedValue({ ...route, mode: 'driving' });
 await update();
 expect(routeService.preview).toHaveBeenCalledOnce();
 expect(routeService.preview).toHaveBeenCalledWith(expect.objectContaining({ mode: 'driving' }));
 expect(button('directions.followWalk')).toBeUndefined();
 await press('directions.startNavigation');
 expect(new URL(nativeUi.openURL.mock.calls.at(-1)![0]).searchParams.get('travelmode')).toBe('driving');
});
it.each(['walking', 'driving', 'replacement'] as const)('uses mode-neutral location guidance for %s and live locale changes', async scenario => {
 const mode = scenario === 'walking' ? 'walking' : 'driving';
 if (scenario === 'replacement') {
  handoff(); await mount();
  controls.location.status = 'loading'; controls.location.position = null;
  await update();
  await press('directions.driving');
  expect(output()).toContain(translations.t('directions.displayedMode', { mode: translations.t('directions.walking') }));
  await press('directions.previewMode');
  controls.token = (vi.mocked(router.setParams).mock.calls.at(-1)![0] as { token: string }).token;
  await update();
 } else {
  controls.location.status = 'loading'; controls.location.position = null;
  controls.token = createRoutePreviewIntent(client, place, undefined, 'details', 'en', undefined, mode);
  await mount();
 }
 const messages = {
  en: 'Waiting for your current location to plan the route…',
  ja: 'ルートを計画するために現在地を確認中…',
  ko: '경로를 계획하기 위해 현재 위치를 확인하는 중…',
 };
 for (const language of ['en', 'ja', 'ko'] as const) {
  controls.language = language;
  await act(async () => { await translations.changeLanguage(language); });
  await update();
  expect(output()).toContain(messages[language]);
  expect(button(`directions.${mode}`)!.props.accessibilityState.selected).toBe(true);
  expect(button(`directions.${mode === 'walking' ? 'driving' : 'walking'}`)!.props.accessibilityState.selected).toBe(false);
  expect(output()).toContain(translations.t('directions.displayedMode', { mode: translations.t(`directions.${mode}`) }));
  expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
 }
 vi.mocked(routeService.preview).mockResolvedValue({ ...route, mode: 'driving' });
 Object.assign(controls.location, { status: 'ready', position: origin, positionTimestamp: Date.now(), watcherTimestamp: Date.now() });
 await update();
 expect(output()).not.toContain(messages.ko);
 if (mode === 'walking') {
  expect(routeService.walking).toHaveBeenCalledOnce(); expect(routeService.preview).not.toHaveBeenCalled();
 } else {
  expect(routeService.preview).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ mode: 'driving' }));
  expect(routeService.walking).not.toHaveBeenCalled();
 }
});
it('shows localized linking recovery while retaining the route preview', async () => {
 handoff(); await mount(); nativeUi.openURL.mockRejectedValue(new Error('private native detail'));
 await press('directions.startNavigation');
 expect(output()).toContain(translations.t('directions.mapsFailed')); expect(output()).not.toContain('private native detail');
 expect(tree!.root.findAllByType('polyline')).toHaveLength(1);
 for (const language of ['ko', 'ja']) { await act(async () => { await translations.changeLanguage(language); }); expect(output()).toContain(translations.t('directions.mapsFailed')); }
});

it('permits external destination navigation without inventing an in-app GPS origin', async () => {
 handoff(); controls.location.position = null; controls.location.status = 'denied'; await mount();
 expect(button('directions.followWalk')).toBeUndefined();
 await press('directions.startNavigation');
 expect(new URL(nativeUi.openURL.mock.calls[0][0]).searchParams.has('origin')).toBe(false);
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});
it('coalesces rapid external navigation presses until native linking settles', async () => {
 handoff(); await mount(); const deferred = Promise.withResolvers<void>(); nativeUi.openURL.mockReturnValue(deferred.promise);
 const action = button('directions.startNavigation')!;
 await act(async () => { action.props.onPress(); action.props.onPress(); });
 expect(nativeUi.openURL).toHaveBeenCalledOnce();
 await act(async () => deferred.resolve());
});

it('renders driving loading/unavailable recovery using actual locales without a walking error claim', async () => {
 const pending = Promise.withResolvers<WalkingRoute & { mode: 'driving' }>();
 vi.mocked(routeService.preview).mockReturnValue(pending.promise);
 controls.token = createRoutePreviewIntent(client, place, undefined, 'map', 'en', undefined, 'driving');
 await mount();
 expect(output()).toContain(translations.t('directions.drivingLoading'));
 await act(async () => pending.reject(new EdgeRequestError('ROUTE_UNAVAILABLE')));
 for (const language of ['en', 'ko', 'ja']) {
  await act(async () => { await translations.changeLanguage(language); });
  expect(output()).toContain(translations.t('directions.drivingUnavailable'));
  expect(output()).not.toContain(translations.t('service.routeUnavailable'));
 }
 expect(routeService.preview).toHaveBeenCalledOnce();
});


it('reserves the measured primary controls, one handle and bottom safe area in the collapsed route geometry', () => {
 // Native layout: a two-line title, wrapped mode choices and both primary actions occupy 310dp.
 // 310 controls + 24 handle + 24 content clearance + 34 Android safe area = 392dp.
 expect(routeSheetGeometry(800, 88, 34, 1.5, 310).peek).toBe(392);
});

async function primaryLayout(height: number) {
 await act(async () => tree!.root.findByProps({ testID: 'route-preview-primary' }).props.onLayout({ nativeEvent: { layout: { width: 320, height } } }));
}

it.each(['en', 'ja', 'ko'] as const)('fits measured two-line primary controls and the mode-preview action above the bottom inset in %s', async language => {
 nativeUi.fontScale = 1.5;
 const previousInset = nativeUi.insets.bottom;
 nativeUi.insets.bottom = 34;
 try {
  controls.language = language;
  await translations.changeLanguage(language);
  handoff(true, { ...place, name: 'A long destination name that occupies two compact title lines' });
  await mount(); await layout();
  await primaryLayout(250);
  const sheet = tree!.root.findByType('dialog');
  expect(sheet.props.snapPoints[0]).toBe(332);
  expect(sheet.props).not.toHaveProperty('handleHeight');
  expect(sheet.props.handleStyle).toEqual({ height: 24 });
  expect(tree!.root.findByType('section').props.contentContainerStyle.paddingBottom).toBe(58);
  const primary = tree!.root.findByProps({ testID: 'route-preview-primary' });
  expect(primary.findAllByType('button').some(b => b.props.accessibilityLabel === translations.t('directions.startNavigation'))).toBe(true);
  expect(primary.findAllByType('text').find(text => text.props.accessibilityRole === 'header')!.props.numberOfLines).toBe(2);
  await press('directions.driving');
  await primaryLayout(310);
  expect(sheet.props.snapPoints[0]).toBe(392);
  expect(tree!.root.findByProps({ testID: 'route-preview-primary' }).findAllByType('button').some(b => b.props.accessibilityLabel === translations.t('directions.previewMode'))).toBe(true);
  expect(tree!.root.findByType('map').props.style.height).toBe(352);
  expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
 } finally { nativeUi.insets.bottom = previousInset; }
});

it('fences expanded and invalid measurements while preserving the map, fit and expanded snap index', async () => {
 handoff(); await mount(); await layout(); await primaryLayout(250); await nativeLayout(360);
 await act(async () => tree!.root.findByType('map').props.onMapReady());
 const map = tree!.root.findByType('map'); const sheet = tree!.root.findByType('dialog');
 const fits = controls.fit.mock.calls.length;
 const height = map.props.style.height; const peek = sheet.props.snapPoints[0];
 await expand(); await act(async () => sheet.props.onChange(1, 720 - sheet.props.snapPoints[1]));
 await primaryLayout(520);
 expect(sheet.props.index).toBe(1); expect(sheet.props.snapPoints[0]).toBe(peek);
 expect(map.props.style.height).toBe(height); expect(controls.fit).toHaveBeenCalledTimes(fits);
 await press('directions.hideJourney');
 for (const invalid of [0, -1, NaN, Infinity]) await primaryLayout(invalid);
 expect(sheet.props.snapPoints[0]).toBe(peek);
 expect(map.props.style.height).toBe(height); expect(controls.fit).toHaveBeenCalledTimes(fits);
 await primaryLayout(250);
 expect(controls.fit).toHaveBeenCalledTimes(fits);
 await expand();
 nativeUi.fontScale = 1.5;
 await sceneLayout(400, 800);
 expect(sheet.props.index).toBe(1);
 const resizedHeight = map.props.style.height; const resizedPeek = sheet.props.snapPoints[0];
 const resizedFits = controls.fit.mock.calls.length;
 await primaryLayout(600);
 expect(sheet.props.index).toBe(1); expect(sheet.props.snapPoints[0]).toBe(resizedPeek);
 expect(map.props.style.height).toBe(resizedHeight); expect(controls.fit).toHaveBeenCalledTimes(resizedFits);
 await press('directions.hideJourney'); await primaryLayout(300);
 expect(sheet.props.snapPoints[0]).toBe(372);
 expect(tree!.root.findByType('map')).toBe(map);
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});

it('caps an oversized primary block to a short viewport while retaining scrollable recovery and expansion intent', async () => {
 handoff(); await mount(); await layout(); await primaryLayout(310); await expand();
 await sceneLayout(640, 240);
 const sheet = tree!.root.findByType('dialog');
 expect(sheet.props.snapPoints).toEqual([88]);
 expect(tree!.root.findByType('section')).toBeDefined();
 await sceneLayout(360, 720);
 expect(sheet.props.index).toBe(1);
 await press('directions.hideJourney'); await primaryLayout(310);
 expect(sheet.props.snapPoints[0]).toBe(382);
});


it('preserves expanded ownership through inset and header changes and remeasures compact content after a locale change', async () => {
 const previousInset = nativeUi.insets.bottom;
 try {
  handoff(); await mount(); await layout(); await primaryLayout(250); await expand();
  const sheet = tree!.root.findByType('dialog');
  nativeUi.insets.bottom = 40; await update();
  await act(async () => tree!.root.findByProps({ testID: 'route-preview-header' }).props.onLayout({ nativeEvent: { layout: { height: 104 } } }));
  expect(sheet.props.index).toBe(1); expect(sheet.props.snapPoints[0]).toBe(338);
  await act(async () => { await translations.changeLanguage('ja'); });
  expect(sheet.props.index).toBe(1);
  await primaryLayout(400);
  await press('directions.hideJourney'); await primaryLayout(280);
  expect(sheet.props.snapPoints[0]).toBe(368);
  expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
 } finally { nativeUi.insets.bottom = previousInset; }
});

it.each(['width', 'locale', 'action'] as const)('ignores a retired compact layout callback after the new %s block has measured', async change => {
 handoff(); await mount(); await layout(); await primaryLayout(250); await nativeLayout(360);
 await act(async () => tree!.root.findByType('map').props.onMapReady());
 const staleLayout = tree!.root.findByProps({ testID: 'route-preview-primary' }).props.onLayout;
 if (change === 'width') await sceneLayout(400, 720);
 if (change === 'locale') await act(async () => { await translations.changeLanguage('ja'); });
 if (change === 'action') await press('directions.driving');
 await primaryLayout(310); await nativeLayout(change === 'width' ? 400 : 360);
 const map = tree!.root.findByType('map'); const sheet = tree!.root.findByType('dialog');
 const fits = controls.fit.mock.calls.length;
 expect(sheet.props.snapPoints[0]).toBe(382); expect(map.props.style.height).toBe(362);
 await act(async () => staleLayout({ nativeEvent: { layout: { width: 320, height: 120 } } }));
 expect(sheet.props.snapPoints[0]).toBe(382); expect(map.props.style.height).toBe(362);
 expect(controls.fit).toHaveBeenCalledTimes(fits);
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});

it('retires the saved compact layout callback on expansion and keeps it retired after collapse', async () => {
 handoff(); await mount(); await layout(); await primaryLayout(250); await nativeLayout(360);
 await act(async () => tree!.root.findByType('map').props.onMapReady());
 const staleLayout = tree!.root.findByProps({ testID: 'route-preview-primary' }).props.onLayout;
 const map = tree!.root.findByType('map'); const sheet = tree!.root.findByType('dialog');
 const fits = controls.fit.mock.calls.length;
 await expand();
 await act(async () => staleLayout({ nativeEvent: { layout: { width: 320, height: 400 } } }));
 expect(sheet.props.snapPoints[0]).toBe(322); expect(map.props.style.height).toBe(422);
 expect(sheet.props.index).toBe(1); expect(controls.fit).toHaveBeenCalledTimes(fits);
 await press('directions.hideJourney'); await primaryLayout(280); await nativeLayout(360);
 const collapsedFits = controls.fit.mock.calls.length;
 await act(async () => staleLayout({ nativeEvent: { layout: { width: 320, height: 120 } } }));
 expect(sheet.props.snapPoints[0]).toBe(352); expect(map.props.style.height).toBe(392);
 expect(controls.fit).toHaveBeenCalledTimes(collapsedFits);
});

it('retires the compact layout callback on unmount before a new preview measures', async () => {
 handoff(); await mount(); await layout(); await primaryLayout(250);
 const staleLayout = tree!.root.findByProps({ testID: 'route-preview-primary' }).props.onLayout;
 await act(async () => { tree!.unmount(); });
 await mount(); await layout(); await primaryLayout(310); await nativeLayout(360);
 await act(async () => tree!.root.findByType('map').props.onMapReady());
 const map = tree!.root.findByType('map'); const fits = controls.fit.mock.calls.length;
 await act(async () => staleLayout({ nativeEvent: { layout: { width: 320, height: 120 } } }));
 expect(tree!.root.findByType('dialog').props.snapPoints[0]).toBe(382);
 expect(map.props.style.height).toBe(362); expect(controls.fit).toHaveBeenCalledTimes(fits);
});

it.each(['walking', 'driving'] as const)('keeps displayed %s metrics and navigation inside the measured compact block', async mode => {
 controls.token = createRoutePreviewIntent(client, place, {origin,destination:place.coordinates,route,mode}, 'map', 'en', undefined, mode);
 await mount();
 const primary = tree!.root.findByProps({testID:'route-preview-primary'});
 const texts = primary.findAllByType('text').map(node => node.props.children);
 expect(texts).toContain(translations.t('map.routeSummary', {meters:867,minutes:6}));
 const start = primary.findAllByType('button').find(node => node.props.accessibilityLabel === translations.t('directions.startNavigation'))!;
 expect(start.findAllByType('icon' as React.ElementType).some(node => node.props.name === 'navigate-outline' && node.props.accessible === false)).toBe(true);
 for (const [key, name] of [['directions.walking','walk-outline'],['directions.driving','car-outline']]) {
   const option = primary.findAllByType('button').find(node => node.props.accessibilityLabel === translations.t(key))!;
   expect(option.findAllByType('icon' as React.ElementType).some(node => node.props.name === name && node.props.accessible === false)).toBe(true);
 }
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});
it.each(['stale', 'denied'] as const)('measures compact %s recovery, retires its former callback and preserves external handoff authority', async state => {
 handoff(); await mount(); await layout(); await primaryLayout(250);
 const old = tree!.root.findByProps({testID:'route-preview-primary'}).props.onLayout;
 if(state==='denied') controls.location.status='denied'; else controls.location.watcherTimestamp=Date.now()-60000;
 await update(); await primaryLayout(390);
 const primary = tree!.root.findByProps({testID:'route-preview-primary'});
 expect(primary.findAllByType('button').some(node => node.props.accessibilityLabel===translations.t('location.retry'))).toBe(true);
 expect(primary.findAllByProps({testID:'route-location-banner'}).length).toBeGreaterThan(0);
 await act(async()=>old({nativeEvent:{layout:{height:120}}}));
 expect(tree!.root.findByType('dialog').props.snapPoints[0]).toBe(462);
 await press('directions.startNavigation'); expect(nativeUi.openURL).toHaveBeenCalledOnce();
 expect(routeService.walking).not.toHaveBeenCalled(); expect(routeService.preview).not.toHaveBeenCalled();
});
it('includes pending and failed route recovery in the measured block and retires pending measurement', async () => {
 const deferred = Promise.withResolvers<WalkingRoute>(); vi.mocked(routeService.walking).mockReturnValueOnce(deferred.promise);
 handoff(false); await mount(); await layout();
 const old = tree!.root.findByProps({testID:'route-preview-primary'}).props.onLayout;
 expect(JSON.stringify(tree!.root.findByProps({testID:'route-preview-primary'}).findAllByType('text').map(node=>node.props.children))).toContain(translations.t('map.routeLoading'));
 await act(async()=>deferred.reject(new EdgeRequestError('UPSTREAM_ERROR')));
 const primary = tree!.root.findByProps({testID:'route-preview-primary'});
 expect(primary.findAllByType('button').some(node=>node.props.accessibilityLabel===translations.t('directions.retry'))).toBe(true);
 await primaryLayout(370); await act(async()=>old({nativeEvent:{layout:{height:120}}}));
 expect(tree!.root.findByType('dialog').props.snapPoints[0]).toBe(442);
 expect(routeService.walking).toHaveBeenCalledOnce();
});

it('retains measured compact controls and map geometry through continuous walking progress', async () => {
 const target={...place,coordinates:{latitude:38.5,longitude:-120.1977}};
 const walkingRoute={...route,encodedPolyline:'_p~iF~ps|U?gE?gE',distanceMeters:200};
 controls.token=createRoutePreviewIntent(client,target,{origin,destination:target.coordinates,route:walkingRoute},'map','en');
 await mount();await layout();await act(async()=>tree!.root.findByType('map').props.onMapReady());
 await press('directions.followWalk');
 for(const longitude of [-120.19995,-120.1998]) {
  vi.mocked(Date.now).mockReturnValue(Date.now()+6000);
  Object.assign(controls.location,{position:{latitude:38.5,longitude},positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();
 }
 expect(output()).toContain(translations.t('directions.navigationNavigating'));
 await primaryLayout(390);await nativeLayout(360);
 const primary=tree!.root.findByProps({testID:'route-preview-primary'});
 const map=tree!.root.findByType('map');const height=map.props.style.height;const fits=controls.fit.mock.calls.length;
 const before=primary.findAllByType('text').map(n=>n.props.children);
 vi.mocked(Date.now).mockReturnValue(Date.now()+6000);
 Object.assign(controls.location,{position:{latitude:38.5,longitude:-120.1996},positionTimestamp:Date.now(),watcherTimestamp:Date.now()});await update();
 expect(tree!.root.findByProps({testID:'route-preview-primary'})).toBe(primary);
 expect(primary.findAllByType('text').map(n=>n.props.children)).not.toEqual(before);
 expect(tree!.root.findByType('map')).toBe(map);expect(map.props.style.height).toBe(height);
 expect(tree!.root.findByType('dialog').props.snapPoints[0]).toBe(462);
 expect(controls.fit).toHaveBeenCalledTimes(fits);expect(routeService.walking).not.toHaveBeenCalled();
});

it('simulates featured arrival after a failed preview without enabling GPS or a provider retry', async () => {
 const { AdmissionContext } = await import('@/features/destination-ar/admission-context');
 const { ArAdmissionStore } = await import('@/features/destination-ar/admission-store');
 const { getDestination } = await import('@/features/destinations/catalog');
 const { destinationToRoutePlace } = await import('@/features/destinations/routing');
 Object.assign(globalThis, { __DEV__: true }); vi.stubEnv('EXPO_PUBLIC_VIRO_SPIKE', '1');
 const store = new ArAdmissionStore('owner'); const target = destinationToRoutePlace(getDestination('pilot-aclc')!)!;
 controls.token = createRoutePreviewIntent(client, target, undefined, 'details', 'en', 'pilot-aclc');
 vi.mocked(routeService.walking).mockRejectedValue(new Error('private provider failure'));
 try {
  await act(async () => { tree = create(<AdmissionContext.Provider value={store}>{render()}</AdmissionContext.Provider>); });
  expect(button('arrival.simulate')).toBeDefined(); expect(routeService.walking).toHaveBeenCalledOnce();
  expect(vi.mocked(useDeviceLocation).mock.calls.at(-1)?.[0]?.enabled).toBe(false);
  expect(store.getSnapshot()?.eligible).toBe(false);
  await press('arrival.simulate'); await act(async () => { await vi.dynamicImportSettled(); });
  expect(router.push).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/destination-ar/[destinationId]' }));
  const navigation = vi.mocked(router.push).mock.calls.at(-1)![0] as unknown as { params: { entryToken: string } };
  expect(store.take(navigation.params.entryToken, 'pilot-aclc')).toMatchObject({ simulated: true, identity: { provenance: 'development' } });
  expect(store.getSnapshot()?.eligible).toBe(false); expect(routeService.walking).toHaveBeenCalledOnce();
 } finally { Object.assign(globalThis, { __DEV__: false }); vi.unstubAllEnvs(); }
});
