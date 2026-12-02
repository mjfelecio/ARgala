import { nativeUi, withHeroUI } from '@/test/native-ui';
import * as React from 'react';
import { BackHandler } from 'react-native';
import * as Reanimated from 'react-native-reanimated';
import { PortalHost } from 'heroui-native/portal';
import { createRequire } from 'node:module';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { createInstance, type i18n } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { localizationOptions } from '@/i18n/options';
import { AR } from '@/config/limits';
import SessionRoute, { DestinationArSessionExperience } from './destination-ar-session-screen';
import ShowcaseScreen from './showcase-screen';
import { ViroRingRoute } from './dev-entry';
import { router } from 'expo-router';
import { destinationIds, getDestination, destinationName } from '@/features/destinations/catalog';
const native = vi.hoisted(() => ({ exhibit: vi.fn(), active: true, focused: true, reduced: false, eligible: true, guest: false,
  headingModule: vi.fn(), principal: 'owner' as string | null, context: null as React.Context<unknown> | null, focusContext: null as React.Context<boolean | undefined> | null,
  transitions: new Map<string, Set<(event: { data: { closing: boolean } }) => void>>(), get: vi.fn(), request: vi.fn(), support: vi.fn(), getItem: vi.fn(), setItem: vi.fn(), gallery: vi.fn(), audio: vi.fn(), load: vi.fn(), gate: vi.fn(), screenshot: vi.fn(), positionWatch: vi.fn(), scanNearby: vi.fn(),
}));
vi.mock('./holographic-assets', () => ({ holographicAssets: { glint: 108, frame: 101, reader: 109, toolbar: 110, actionMask: 111, overview: 102, history: 103, highlights: 104, 'visitor-notes': 105, facts: 106, chapter: 107 } }));
vi.mock('@/lib/use-app-active', () => ({ useAppActive: () => native.active }));
vi.mock('@/features/auth/guest-context', () => ({ useGuestAccess: () => ({ enabled: native.guest }) }));
vi.mock('@/features/auth/provider', () => ({ useAuth: () => ({ session: native.principal ? { user: { id: native.principal } } : null }) }));
vi.mock('@react-native-async-storage/async-storage', () => ({ default: { getItem: native.getItem, setItem: native.setItem } }));
vi.mock('expo-location', () => ({
  Accuracy: { High: 4 },
  getForegroundPermissionsAsync: async () => granted,
  hasServicesEnabledAsync: async () => true,
  getCurrentPositionAsync: () => new Promise(() => {}),
  watchPositionAsync: native.positionWatch,
}));
vi.mock('@/features/places/service', () => ({ placesService: { nearby: native.scanNearby } }));
vi.mock('./camera-heading', () => ({ cameraHeadingModule: native.headingModule, updateHeadingLocation: vi.fn() }));
vi.mock('expo-camera', () => ({ Camera: { getCameraPermissionsAsync: native.get, requestCameraPermissionsAsync: native.request } }));
vi.mock('@/features/settings/provider', () => ({ useSettings: () => ({ systemVoice: true, soundEffects: true, language: translations?.resolvedLanguage ?? 'en' }) }));
vi.mock('./intro-emblem-asset', () => ({ introEmblemAsset: 1 }));
vi.mock('./development-audio-loader', () => ({ loadDevelopmentSystemAudio: native.audio }));
vi.mock('./development-featured-media-assets', () => ({ featuredPreviewAssets: { D01: 1, D02: 2, D03: 3, D04: 4, D05: 5, D06: 6, D07: 7, D08: 8, D09: 9 }, additionalPreviewAssets: { D01: 101, D03: 103, D04: 104, D05: 105, D06: 106, D07: 107, D09: 109 } }));
vi.mock('./development-gallery-loader', () => ({ loadDevelopmentGalleryContent: native.gallery }));
vi.mock('./ring-loader', () => ({ loadRingScene: native.load }));
vi.mock('./exhibit-loader', () => ({ loadExhibitScene: native.exhibit }));
vi.mock('@/features/ar-photo/ar-photo-controls', async () => { const R = await import('react'); return { ArPhotoControls: ({ leadingAction, trailingAction, ...props }: Record<string, unknown>) => props.running && props.capture ? R.createElement('photo-controls', props, leadingAction as React.ReactNode, trailingAction as React.ReactNode) : R.createElement(R.Fragment, null, leadingAction as React.ReactNode, trailingAction as React.ReactNode) }; });
vi.mock('expo-router', async () => {
  const require = createRequire(import.meta.url); const focus = require('expo-router/build/react-navigation/core/useIsFocused');
  native.context = require('expo-router/build/react-navigation/core/NavigationContext').NavigationContext; native.focusContext = focus.IsFocusedContext;
  return { useNavigation: require('expo-router/build/react-navigation/core/useNavigation').useNavigation, useIsFocused: focus.useIsFocused,
    router: { push: vi.fn(), back: vi.fn(), canGoBack: () => true, navigate: vi.fn() } };
});
vi.mock('@reactvision/react-viro', async () => {
  const R = await import('react');
  return { ViroSound: 'viro-sound', ViroARScene: 'native-scene', ViroQuad: 'quad', ViroGeometry: 'geometry', ViroPolyline: 'polyline', ViroText: 'viro-text', ViroImage: 'viro-image',
    ViroNode: R.forwardRef((props: { children?: React.ReactNode }, ref) => { R.useImperativeHandle(ref, () => ({ setNativeProps: vi.fn() })); return R.createElement('node', props, props.children); }),
    ViroARSceneNavigator: R.forwardRef((props: { initialScene: { scene: () => React.JSX.Element } }, ref) => {
      R.useImperativeHandle(ref, () => ({ arSceneNavigator: { takeScreenshot: native.screenshot } }), []);
      return R.createElement('native-navigator', props, R.createElement(props.initialScene.scene));
    }),
    ViroMaterials: { createMaterials: vi.fn() }, ViroAnimations: { registerAnimations: vi.fn() }, ViroTrackingStateConstants: { TRACKING_UNAVAILABLE: 1, TRACKING_LIMITED: 2, TRACKING_NORMAL: 3 } };
});
const identity = { admissionId: 'development-entry', destinationId: 'development-aclc', principalId: 'owner', provenance: 'development' as const };
const granted = { granted: true, canAskAgain: true, status: 'granted', expires: 'never' };
const navigation = { isFocused: () => native.focused, addListener: (name: string, callback: (event: { data: { closing: boolean } }) => void) => {
  const set = native.transitions.get(name) ?? new Set(); native.transitions.set(name, set); set.add(callback); return () => set.delete(callback);
} };
let tree: ReactTestRenderer | undefined; let translations: i18n; let child: () => React.ReactElement;
const scrollNearbyResults = vi.fn();
function wrapper() { return React.createElement(I18nextProvider, { i18n: translations }, withHeroUI(React.createElement(native.context!.Provider, { value: navigation }, React.createElement(native.focusContext!.Provider, { value: native.focused }, child(), React.createElement(PortalHost))))); }
async function mount(element?: () => React.ReactElement) { if (element) child = element; await act(async () => { tree = create(wrapper(), {
  createNodeMock: node => (node.props as { testID?: string }).testID === 'ar-nearby-results-scroll' ? { scrollTo: scrollNearbyResults } : null,
}); }); }
async function update() { await act(async () => tree!.update(wrapper())); }
async function layout() { await act(async () => tree!.root.findByProps({ testID: 'destination-ar-scene' }).props.onLayout({ nativeEvent: { layout: { width: 360, height: 800 } } })); }
async function press(key: string) { await act(async () => tree!.root.findAllByType('button').find(node => node.props.accessibilityLabel === translations.t(key))!.props.onPress()); }
async function selectDestination(id: typeof destinationIds[number]) {
  const language = (translations.resolvedLanguage ?? 'en') as 'en' | 'ja' | 'ko';
  const label = destinationName(getDestination(id)!, language);
  await act(async () => tree!.root.findAllByType('button').find(node => node.props.accessibilityLabel === label)!.props.onPress());
}
async function settle() { await act(async () => { await vi.dynamicImportSettled(); }); }
async function start() { await press('destinationAr.start'); await settle(); }
const cameras = () => tree!.root.findAllByType('native-navigator' as React.ElementType);
const copy = () => JSON.stringify(tree!.toJSON());
it.each(['en', 'ja', 'ko'])('opens bounded %s help without remounting the camera and fences retained native actions', async locale => {
  await translations.changeLanguage(locale); await mount(); await layout(); await start(); await ready();
  const camera = cameras()[0]; const retained = node('ring-tile-history').props.onClick;
  await press('destinationRing.help');
  expect(copy()).toContain(translations.t('destinationStories.helpTitle'));
  expect(translations.getResource(locale, 'translation', 'destinationRing.recenterRecovery')).toBeTruthy();
  expect(copy()).toContain(translations.t('destinationRing.recenterRecovery'));
  expect(node('ring-tile-history').props.onClick).toBeUndefined();
  await act(async () => retained()); expect(node('ring-focused-panel')).toBeUndefined();
  expect(cameras()[0]).toBe(camera);
  expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(0);
  await press('destinationStories.dismissHelp');
  await ready(); await click('ring-tile-history'); await finish();
  expect(node('ring-focused-panel')).toBeDefined();
  expect(native.support).toHaveBeenCalledOnce();
});
it('switches the actual Showcase camera layers in sequence and scans only on explicit action', async () => {
  const { getExhibitSceneHost } = await import('./exhibit-ring-scene');
  const Scene = getExhibitSceneHost('D01')!;
  native.exhibit.mockResolvedValue(Scene);
  const stop = vi.fn();
  const heading = { start: vi.fn(), stop: vi.fn(),
    addListener: vi.fn((_event: string, _receive: (event: { owner: number; degrees: number | null; measuredAt: number }) => void) => ({ remove: vi.fn() })) };
  native.headingModule.mockReturnValue(heading);
  const back = vi.spyOn(BackHandler, 'addEventListener');
  native.positionWatch.mockReset().mockImplementation(async (_options, receive) => {
    receive({ coords: { latitude: 11, longitude: 124, accuracy: 5 }, timestamp: Date.now() });
    return { remove: stop };
  });
  native.scanNearby.mockReset().mockResolvedValue([]);
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D01'); await layout(); await start(); await ready();
  const camera = cameras()[0];
  expect(native.positionWatch).not.toHaveBeenCalled();
  expect(native.scanNearby).not.toHaveBeenCalled();
  await click('ring-tile-overview'); await finish();
  expect(node('ring-focused-panel')).toBeDefined();
  const capture = tree!.root.findByType('photo-controls' as React.ElementType).props.capture;
  const pressMode = async (view: string) => {
    await act(async () => tree!.root.findAllByType('button').find(button => button.props.testID === `ar-select-${view}`)!.props.onPress());
  };
  await pressMode('nearby');
  expect(node('ar-view-details').props.animation.run).toBe(true);
  expect(node('ar-view-nearby')).toBeUndefined();
  const retired = node('ar-view-details').props.animation.onFinish;
  await act(async () => retired());
  expect(node('ar-view-details').props.visible).toBe(false);
  expect(node('ar-view-nearby').props.animation.run).toBe(true);
  expect((await capture('retired-capture')).errorCode).toBe(6);
  await act(async () => retired());
  expect(node('ar-view-nearby').props.animation.run).toBe(true);
  await act(async () => node('ar-view-nearby').props.animation.onFinish());
  await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
  expect(cameras()[0]).toBe(camera);
  expect(native.scanNearby).not.toHaveBeenCalled();
  const retiredScan = tree!.root.findAllByType('button').find(button => button.props.accessibilityLabel === translations.t('arNearby.scan'))!.props.onPress;
  expect(native.positionWatch).toHaveBeenCalledWith(expect.objectContaining({ distanceInterval: 0 }), expect.any(Function), expect.any(Function));
  await press('arNearby.scan');
  expect(native.scanNearby).toHaveBeenCalledExactlyOnceWith({ center: { latitude: 11, longitude: 124 }, language: 'en', radiusMeters: 1000 });
  expect(copy()).toContain(translations.t('arNearby.empty'));
  native.scanNearby.mockResolvedValueOnce([{ id: 'synthetic-place', providerId: 'synthetic-place', name: 'Test nearby place',
    provider: 'google', coordinates: { latitude: 11.001, longitude: 124 }, attributions: [] }]);
  await press('arNearby.rescan');
  expect(copy()).toContain(translations.t('arNearby.headingWeak'));
  expect(copy()).not.toContain('Google Maps');
  expect(heading.start).toHaveBeenCalledOnce();
  const receiveHeading = heading.addListener.mock.calls[0][1];
  const nativeScene = tree!.root.findByType('native-scene' as React.ElementType);
  for (let sample = 0; sample < 3; sample++) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
      nativeScene.props.onCameraTransformUpdate({ position: [0, 2, 0], forward: [0, 0, -1] });
      receiveHeading({ owner: heading.start.mock.calls[0][0], degrees: 0, measuredAt: Date.now() });
    });
  }
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(true);
  const card = tree!.root.findAllByType('node' as React.ElementType)
    .find(item => item.props.position?.[2] === -3.05 && item.props.onClick)!;
  const tapCard = card.props.onClick;
  nativeUi.openURL.mockReset().mockResolvedValue(undefined);
  expect(cameras()[0]).toBe(camera);
  expect(copy()).not.toContain('ar-nearby-results-screen');
  expect(native.scanNearby).toHaveBeenCalledTimes(2);
  const receiveFix = native.positionWatch.mock.calls[0][1];
  const fix = (accuracy: number) => receiveFix({ coords: { latitude: 11, longitude: 124, accuracy }, timestamp: Date.now() });
  const pair = async (degrees: number | null, advance = 100) => {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(advance);
      nativeScene.props.onCameraTransformUpdate({ position: [0, 2, 0], forward: [0, 0, -1] });
      receiveHeading({ owner: heading.start.mock.calls[0][0], degrees, measuredAt: Date.now() });
    });
  };
  await act(async () => fix(101));
  await pair(0, 2000);
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(true);
  await press('arNearby.rescan');
  expect(native.scanNearby).toHaveBeenCalledTimes(2);
  await act(async () => fix(5));
  await pair(0);
  await pair(0);
  await pair(0);
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(true);
  await pair(null);
  await act(async () => { await vi.advanceTimersByTimeAsync(4899); });
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(true);
  await act(async () => { await vi.advanceTimersByTimeAsync(1); });
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(false);
  await pair(0);
  await pair(0);
  await pair(0);
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(true);
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  await act(async () => tapCard());
  expect(copy()).not.toContain('ar-nearby-results-screen');
  expect(copy()).toContain(translations.t('arNearby.trackingLost'));
  const resultsButton = () => tree!.root.findAllByType('button').find(button => button.props.accessibilityLabel === translations.t('arNearby.results', { count: 1 }))!;
  const list = resultsButton();
  expect(list.props.disabled).toBeFalsy();
  await act(async () => list.props.onPress());
  expect(copy()).toContain('Test nearby place');
  expect(copy()).toContain('Google Maps');
  expect(cameras()).toHaveLength(0);
  expect(stop).toHaveBeenCalledOnce();
  expect(heading.stop).toHaveBeenCalledWith(heading.start.mock.calls[0][0]);

  const returnLabel = translations.t('arNearby.returnToAr');
  const scroll = () => tree!.root.findByProps({ testID: 'ar-nearby-results-scroll' });
  const footer = () => tree!.root.findByProps({ testID: 'ar-nearby-results-footer' });
  const footerHasReturn = () => footer().findAllByType('button').some(item => item.props.accessibilityLabel === returnLabel);
  expect(scroll().findAllByType('button').some(item => item.props.accessibilityLabel === returnLabel)).toBe(false);
  expect(footerHasReturn()).toBe(true);
  expect(copy()).not.toContain('Show card in AR');
  expect(copy()).toContain('1 place found');
  const mapsLabel = translations.t('arNearby.openPlaceInMaps', { name: 'Test nearby place' });
  const mapsButton = () => scroll().findAllByType('button').find(item => item.props.accessibilityLabel === mapsLabel)!;
  await act(async () => mapsButton().props.onPress());
  expect(nativeUi.openURL).toHaveBeenCalledExactlyOnceWith('https://www.google.com/maps/search/?api=1&query=Test%20nearby%20place&query_place_id=synthetic-place');
  expect(scroll().findAllByType('button').map(item => item.props.accessibilityLabel)).toEqual([mapsLabel]);
  await act(async () => { expect(back.mock.calls.at(-1)![1]({ type: 'hardwareBackPress', timeStamp: Date.now() })).toBe(true); });
  expect(cameras()).toHaveLength(1);
  await ready([0, 2, 0], [0, 0, -1], false);
  await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
  expect(node('ar-nearby-bearing-frame').props.visible).toBe(false);
  expect(heading.start).toHaveBeenCalledTimes(2);
  expect(heading.start.mock.calls[1][0]).not.toBe(heading.start.mock.calls[0][0]);
  await act(async () => resultsButton().props.onPress());
  expect(copy()).toContain('Test nearby place');
  expect(native.scanNearby).toHaveBeenCalledTimes(2);
  const expiredMaps = mapsButton().props.onPress;
  await act(async () => { await vi.advanceTimersByTimeAsync(120000); });
  expect(copy()).not.toContain('Test nearby place');
  expect(copy()).toContain(translations.t('arNearby.resultsExpired'));
  expect(footerHasReturn()).toBe(true);
  await act(async () => expiredMaps());
  expect(nativeUi.openURL).toHaveBeenCalledTimes(1);
  expect(cameras()).toHaveLength(0);
  await press('arNearby.returnToAr');
  expect(cameras()).toHaveLength(1);
  await ready([0, 2, 0], [0, 0, -1], false);
  await pressMode('details');
  await act(async () => node('ar-view-nearby').props.animation.onFinish());
  expect(node('ar-view-nearby')).toBeUndefined();
  await act(async () => node('ar-view-details').props.animation.onFinish());
  expect(cameras()[0]).not.toBe(camera);
  expect(node('ring-focused-panel')).toBeDefined();
  expect(stop).toHaveBeenCalledTimes(3);
  await pressMode('nearby');
  await act(async () => node('ar-view-details').props.animation.onFinish());
  await act(async () => node('ar-view-nearby').props.animation.onFinish());
  await act(async () => { await vi.advanceTimersByTimeAsync(1000); retiredScan(); });
  expect(native.scanNearby).toHaveBeenCalledTimes(2);
});
it('reveals the selected Nearby card in the results list and opens Maps only from its button', async () => {
  native.reduced = true;
  const { getExhibitSceneHost } = await import('./exhibit-ring-scene');
  native.exhibit.mockResolvedValue(getExhibitSceneHost('D01')!);
  const heading = { start: vi.fn(), stop: vi.fn(),
    addListener: vi.fn((_event: string, _receive: (event: { owner: number; degrees: number; measuredAt: number }) => void) => ({ remove: vi.fn() })) };
  native.headingModule.mockReturnValue(heading);
  const fix = (accuracy: number) => ({ coords: { latitude: 11, longitude: 124, accuracy }, timestamp: Date.now() });
  native.positionWatch.mockImplementation(async (_options, receive) => {
    receive(fix(5));
    return { remove: vi.fn() };
  });
  native.scanNearby.mockResolvedValue([
    { id: 'closer', providerId: 'closer', name: 'Closer place', provider: 'google', coordinates: { latitude: 11, longitude: 124.001 }, attributions: [] },
    { id: 'selected', providerId: 'selected', name: 'Selected place', provider: 'google', coordinates: { latitude: 11.002, longitude: 124 }, attributions: [] },
  ]);
  nativeUi.openURL.mockReset().mockResolvedValue(undefined);
  scrollNearbyResults.mockClear();
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D01'); await layout(); await start(); await ready();
  await act(async () => tree!.root.findAllByType('button').find(button => button.props.testID === 'ar-select-nearby')!.props.onPress());
  await press('arNearby.scan');
  const receiveHeading = heading.addListener.mock.calls[0][1];
  for (let sample = 0; sample < 3; sample++) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
      tree!.root.findByType('native-scene' as React.ElementType).props.onCameraTransformUpdate({ position: [0, 2, 0], forward: [0, 0, -1] });
      receiveHeading({ owner: heading.start.mock.calls[0][0], degrees: 0, measuredAt: Date.now() });
    });
  }
  const card = tree!.root.findAllByType('node' as React.ElementType)
    .find(item => item.props.position?.[2] === -3.05 && item.props.onClick)!;
  const tapCard = card.props.onClick;
  // The visible card remains usable during the brief GPS display buffer.
  await act(async () => native.positionWatch.mock.calls[0][1](fix(101)));
  await act(async () => tapCard());
  expect(nativeUi.openURL).not.toHaveBeenCalled();
  expect(cameras()).toHaveLength(0);
  const scroll = () => tree!.root.findByProps({ testID: 'ar-nearby-results-scroll' });
  const selected = () => tree!.root.findByProps({ testID: 'ar-nearby-selected-row' });
  expect(selected().findAllByType('text').some(item => item.props.children === 'Selected place')).toBe(true);
  await act(async () => selected().props.onLayout({ nativeEvent: { layout: { y: 612 } } }));
  expect(scrollNearbyResults).not.toHaveBeenCalled();
  await act(async () => scroll().props.onContentSizeChange(360, 920));
  expect(scrollNearbyResults).toHaveBeenCalledExactlyOnceWith({ y: 604, animated: false });
  expect(selected().props.className).toContain('bg-mint');
  await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
  expect(selected().props.className).not.toContain('bg-mint');
  await act(async () => selected().props.onLayout({ nativeEvent: { layout: { y: 620 } } }));
  expect(scrollNearbyResults).toHaveBeenCalledOnce();

  const mapsLabel = translations.t('arNearby.openPlaceInMaps', { name: 'Selected place' });
  const openMaps = scroll().findAllByType('button').find(button => button.props.accessibilityLabel === mapsLabel)!.props.onPress;
  await act(async () => openMaps());
  expect(nativeUi.openURL).toHaveBeenCalledExactlyOnceWith('https://www.google.com/maps/search/?api=1&query=Selected%20place&query_place_id=selected');
  expect(native.scanNearby).toHaveBeenCalledOnce();
  await press('arNearby.returnToAr');
  await act(async () => { tapCard(); openMaps(); });
  expect(nativeUi.openURL).toHaveBeenCalledOnce();
  expect(copy()).not.toContain('ar-nearby-results-screen');
  expect(cameras()).toHaveLength(1);
});

it('expires Nearby GPS without a new sample or a recurring scene render and checks freshness on Scan', async () => {
  native.reduced = true;
  const { getExhibitSceneHost } = await import('./exhibit-ring-scene');
  native.exhibit.mockResolvedValue(getExhibitSceneHost('D01')!);
  native.positionWatch.mockImplementation(async (_options, receive) => {
    receive({ coords: { latitude: 11, longitude: 124, accuracy: 5 }, timestamp: Date.now() });
    return { remove: vi.fn() };
  });
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D01'); await layout(); await start(); await ready();
  await act(async () => tree!.root.findAllByType('button').find(button => button.props.testID === 'ar-select-nearby')!.props.onPress());
  const scan = () => tree!.root.findAllByType('button').find(button => button.props.accessibilityLabel === translations.t('arNearby.scan'))!;
  const currentPoseHandler = () => tree!.root.findByType('native-scene' as React.ElementType).props.onCameraTransformUpdate;
  const poseHandler = currentPoseHandler();
  const pressScan = scan().props.onPress;
  expect(scan().props.disabled).toBe(false);
  await act(async () => { await vi.advanceTimersByTimeAsync(AR.positionMaxAgeMs); });
  expect(currentPoseHandler()).toBe(poseHandler);
  expect(scan().props.disabled).toBe(false);

  // A native press may arrive after the wall-clock deadline but before the UI timer.
  const deadline = Date.now() + 1;
  vi.setSystemTime(deadline);
  await act(async () => pressScan());
  expect(native.scanNearby).not.toHaveBeenCalled();
  await act(async () => { await vi.advanceTimersByTimeAsync(1); });
  expect(scan().props.disabled).toBe(true);
  expect(copy()).toContain(translations.t('arNearby.waitingLocation'));
  expect(native.positionWatch).toHaveBeenCalledOnce();
});

it('keeps guest Showcase in Nearby view without accessing location or Places', async () => {
  native.principal = null;
  native.guest = true;
  native.reduced = true;
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D01')!);
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D01'); await layout(); await start(); await ready();
  await act(async () => tree!.root.findAllByType('button').find(button => button.props.testID === 'ar-select-nearby')!.props.onPress());
  expect(copy()).toContain(translations.t('arNearby.signInHint'));
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  expect(copy()).toContain(translations.t('destinationAr.trackingLost'));
  expect(cameras()).toHaveLength(1);
  expect(native.positionWatch).not.toHaveBeenCalled();
  expect(native.scanNearby).not.toHaveBeenCalled();
});
it('bounds the complete top utility stack to the measured short scene and keeps one scroll owner', async () => {
  await mount(); await layout(); await start(); await ready();
  await act(async () => tree!.root.findByProps({ testID: 'destination-ar-scene' }).props.onLayout({ nativeEvent: { layout: { width: 320, height: 360 } } }));
  await press('destinationRing.help');
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  const top = tree!.root.findAllByType('safe-area' as React.ElementType).find(node => node.props.testID === 'ar-top-utilities')!;
  expect(top.props.style.maxHeight).toBe(360);
  const body = tree!.root.findByProps({ testID: 'ar-utility-body' });
  expect(body.props.contentContainerClassName).toBe('gap-3 px-4');
  expect(body.findAllByProps({ testID: 'ar-help' })).toHaveLength(1);
  expect(body.findAllByProps({ accessibilityLabel: translations.t('destinationStories.dismissHelp') }).length).toBeGreaterThan(0);
  expect(cameras()).toHaveLength(1);
});
it('hands photo capture only to the current live navigator and retires the old frame callback on background', async () => {
  await mount(); await layout(); expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(0);
  await start(); await ready();
  const photo = tree!.root.findByType('photo-controls' as React.ElementType); expect(photo.props.running).toBe(true);
  native.screenshot.mockResolvedValueOnce({ success: true, url: '/synthetic.jpg', errorCode: -1 });
  const capture = photo.props.capture;
  await capture('synthetic-photo'); expect(native.screenshot).toHaveBeenCalledWith('synthetic-photo', false);
  const key = photo.props.sessionKey;
  await active(false); expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(0);
  expect((await capture('retired-photo')).errorCode).toBe(6); expect(native.screenshot).toHaveBeenCalledOnce();
  await active(true); await settle(); await ready();
  expect(tree!.root.findByType('photo-controls' as React.ElementType).props.sessionKey).not.toBe(key);
});
it('retires in-app capture while a school-only History image is in the reader', async () => {
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D03')!);
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D03'); await layout(); await start(); await ready();
  const capture = tree!.root.findByType('photo-controls' as React.ElementType).props.capture;
  await click('ring-tile-exhibit:history'); await finish();
  expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(0);
  expect((await capture('restricted-history')).errorCode).toBe(6);
  expect(native.screenshot).not.toHaveBeenCalled();
  await click('ring-action-close'); await finish();
  expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(1);
});

it('keeps in-app capture unavailable throughout the ACLC school exhibit', async () => {
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D10')!);
  await mount(() => <ShowcaseScreen />);
  await selectDestination('D10'); await layout(); await start(); await ready();
  expect(node('exhibit-gallery-entry')).toBeDefined();
  expect(tree!.root.findAllByType('photo-controls' as React.ElementType)).toHaveLength(0);
  await click('ring-tile-exhibit:history');
  const captions = () => tree!.root.findAllByType('viro-text' as React.ElementType)
    .filter(item => item.props.testID === 'ring-gallery-caption');
  expect(captions()).toHaveLength(0);
  await finish();
  expect(captions()).toHaveLength(0);
  for (let page = 0; page < 20 && !captions().length; page++) await click('ring-action-next');
  expect(captions()).toHaveLength(1);
});

it.each(['UNSUPPORTED', 'SUPPORTED', 'TRANSIENT', 'UNKNOWN', 'FAILED', 'MISSING'])('offers fallback only for definite native incapability: %s', async result => {
  if (result === 'MISSING') delete nativeUi.modules.VRTARSceneNavigatorModule;
  else native.support.mockImplementation(callback => callback(result));
  await mount(() => React.createElement(DestinationArSessionExperience, { identity, freshEligible: native.gate, unsupportedFallback: React.createElement('fallback-reader') }));
  expect(tree!.root.findAllByType('fallback-reader' as React.ElementType)).toHaveLength(0);
  await layout(); await start();
  expect(tree!.root.findAllByType('fallback-reader' as React.ElementType)).toHaveLength(result === 'UNSUPPORTED' ? 1 : 0);
  if (result === 'UNSUPPORTED') { expect(native.get).not.toHaveBeenCalled(); expect(cameras()).toHaveLength(0); expect(native.load).not.toHaveBeenCalled(); }
});
function node(id: string) { return tree!.root.findAllByType('node' as React.ElementType).find(value => value.props.testID === id)!; }
async function click(id: string) {
  if (id === 'ring-action-larger' || id === 'ring-action-smaller') return press(id === 'ring-action-larger' ? 'destinationRing.increaseTextSize' : 'destinationRing.decreaseTextSize');
  await act(async () => node(id).props.onClick?.());
}
function text(id: string) { return tree!.root.findAllByType('viro-text' as React.ElementType).find(value => value.props.testID === id)!.props.text as string; }
async function ready(position = [0, 2, 0], forward = [0, 0, -1], settleIntro = true) {
  await act(async () => { const scene = tree!.root.findByType('native-scene' as React.ElementType); scene.props.onTrackingUpdated(3, 1); scene.props.onCameraTransformUpdate({ position, forward }); });
  if (settleIntro) { await act(async () => { await vi.advanceTimersByTimeAsync(3000); }); await act(async () => tree!.root.findAllByType('native-scene' as React.ElementType)[0]?.props.onCameraTransformUpdate({ position, forward })); }
}
async function finish() { await act(async () => node('ring-focused-panel').props.animation.onFinish()); }
async function active(value: boolean) { native.active = value; await update(); await settle(); }
beforeEach(async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, __DEV__: true }); vi.stubEnv('EXPO_PUBLIC_VIRO_SPIKE', '1'); vi.useFakeTimers(); vi.setSystemTime(1000);
  native.active = native.focused = native.eligible = true; native.reduced = false; native.guest = false; native.principal = 'owner'; native.transitions.clear();
  vi.spyOn(Reanimated, 'useReducedMotion').mockImplementation(() => native.reduced);
  native.get.mockReset().mockResolvedValue(granted); native.request.mockReset().mockResolvedValue({ ...granted, granted: false, status: 'denied' });
  native.positionWatch.mockReset(); native.scanNearby.mockReset(); native.headingModule.mockReset().mockReturnValue(null);
  native.screenshot.mockReset(); native.audio.mockReset().mockResolvedValue(null); native.gallery.mockReset().mockImplementation(async () => (await import('./development-ring-content')).developmentRingContent);
  native.support.mockReset().mockImplementation(callback => callback('SUPPORTED')); nativeUi.modules.VRTARSceneNavigatorModule = { isARSupportedOnDevice: native.support };
  native.getItem.mockReset().mockImplementation(async key => key.startsWith('argala.ar-') ? 'complete' : null); native.setItem.mockReset().mockResolvedValue(undefined);
  native.exhibit.mockReset().mockResolvedValue(null);
  native.gate.mockReset().mockImplementation(() => native.eligible); native.load.mockReset().mockImplementation(async () => (await import('./destination-ring-scene')).DestinationRingSceneHost);
  translations = createInstance(); await translations.use(initReactI18next).init({ ...localizationOptions, resources: structuredClone(localizationOptions.resources), lng: 'en', react: { useSuspense: false } });
  child = () => React.createElement(DestinationArSessionExperience, { identity, freshEligible: native.gate });
  const original = console.error; vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => { if (!String(args[0]).startsWith('react-test-renderer is deprecated')) original(...args); });
});
afterEach(async () => { await act(async () => tree?.unmount()); tree = undefined; vi.clearAllTimers(); vi.useRealTimers(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });
it.each([false, true])('guards M3 release/disabled entry before storage, permissions or loading (development=%s)', async development => {
  Object.assign(globalThis, { __DEV__: development }); vi.stubEnv('EXPO_PUBLIC_VIRO_SPIKE', development ? '0' : '1');
  await mount(() => React.createElement(ViroRingRoute)); expect(copy()).toContain(translations.t('destinationAr.unavailable'));
  expect(native.getItem).not.toHaveBeenCalled(); expect(native.get).not.toHaveBeenCalled(); expect(native.load).not.toHaveBeenCalled();
});
it('resolves lazy native code before final eligibility and waits for installed stack transition readiness', async () => {
  const module = Promise.withResolvers<typeof import('./destination-ring-scene').DestinationRingSceneHost>(); native.load.mockReturnValueOnce(module.promise);
  await mount(); await layout(); await act(async () => native.transitions.get('transitionStart')?.forEach(cb => cb({ data: { closing: false } })));
  await press('destinationAr.start'); expect(native.gate).not.toHaveBeenCalled(); expect(cameras()).toHaveLength(0);
  native.eligible = false; await act(async () => module.resolve((await import('./destination-ring-scene')).DestinationRingSceneHost)); await settle();
  expect(native.gate).not.toHaveBeenCalled(); await act(async () => native.transitions.get('transitionEnd')?.forEach(cb => cb({ data: { closing: false } })));
  expect(native.gate).toHaveBeenCalledOnce(); expect(cameras()).toHaveLength(0); expect(copy()).toContain(translations.t('destinationAr.errors.entry-ineligible'));
});
it('releases rendering on background, restores logical panel/page/size from a new pose and avoids duplicate preference reads', async () => {
  await mount(); await layout(); await start(); await ready(); native.gate.mockClear(); await click('ring-tile-history'); await finish(); await click('ring-action-next'); await click('ring-action-larger');
  const page = text('ring-page-indicator'); const oldTracking = tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated;
  await active(false); expect(cameras()).toHaveLength(0); native.eligible = false;
  await act(async () => native.transitions.get('transitionStart')?.forEach(cb => cb({ data: { closing: false } })));
  await active(true); expect(cameras()).toHaveLength(0);
  await act(async () => native.transitions.get('transitionEnd')?.forEach(cb => cb({ data: { closing: false } }))); await settle(); await ready([6, 3, 4], [1, 0, 0]);
  expect(node('ring-focused-panel').props.position).toEqual([8.25, 3, 4]); expect(text('ring-page-indicator')).toBe(page);
  expect(native.getItem).toHaveBeenCalledTimes(2); expect(native.get).toHaveBeenCalledTimes(2); expect(native.request).not.toHaveBeenCalled(); expect(native.gate).not.toHaveBeenCalled();
  await act(async () => oldTracking(2, 1)); expect(copy()).not.toContain(translations.t('destinationAr.trackingLost'));
});
it('restores the same approved image and caption page through the real screen session owner', async () => {
  const approved = (value: string) => ({ value, approvalReference: 'Synthetic test only' });
  const media = { id: 'test-cover', source: 1, credit: 'Test credit', approvalReference: 'test', rightsReference: 'test', alt: { en: approved('Test image') }, caption: { en: approved('Complete synthetic caption '.repeat(20)) } };
  child = () => <DestinationArSessionExperience identity={identity} freshEligible={native.gate} content={[{ id: 'overview', role: 'overview', approved: { title: { en: approved('Test chapter') }, body: { en: approved('Complete body') }, media: [media] } }]} />;
  await mount(); await layout(); await start(); await ready(); await click('ring-tile-overview'); await finish(); await click('ring-action-next');
  const caption = text('ring-gallery-caption'); const page = text('ring-page-indicator');
  await active(false); await active(true); await ready([6, 3, 4], [1, 0, 0]);
  expect(tree!.root.findByProps({ testID: 'ring-gallery-image' }).props.source).toBe(1);
  expect(text('ring-gallery-caption')).toBe(caption); expect(text('ring-page-indicator')).toBe(page);
});
it('starts deployment only after tracking is ready and automatically enables interaction without a skip button', async () => {
  native.getItem.mockResolvedValue(null); await mount(); await layout(); await start(); expect(node('ring-tile-overview')).toBeUndefined();
  expect(native.setItem).not.toHaveBeenCalled();
  await ready([0, 2, 0], [0, 0, -1], false);
  expect(node('cinematic-emblem')).toBeDefined(); expect(node('cinematic-history')).toBeDefined();
  await click('ring-tile-history'); expect(node('ring-focused-panel')).toBeUndefined();
  expect(copy()).not.toContain('Skip introduction');
  await ready(); expect(node('cinematic-history')).toBeUndefined(); await click('ring-tile-history'); expect(node('ring-focused-panel')).toBeDefined();
  expect(native.setItem).toHaveBeenCalledWith('argala.ar-cinematic.v1:development:development-aclc', 'complete');
});
it('skips staged reveal for reduced motion while retaining the native content boundary', async () => {
  native.reduced = true; native.getItem.mockResolvedValue(null); await mount(); await layout(); await start(); await ready();
  expect(node('ring-tile-history')).toBeDefined(); await click('ring-tile-history'); await finish();
  expect(tree!.root.findAllByType('safe-area' as React.ElementType).flatMap(area => area.findAllByType('text')).flatMap(value => value.children).join(' ')).not.toContain('This is development sample text');
});
it('does not auto-restart initial or recovering installation interruptions', async () => {
  await mount(); await layout(); await start(); await active(false); await active(true);
  expect(cameras()).toHaveLength(0); expect(native.support).toHaveBeenCalledOnce(); await press('common.retry'); await settle(); await ready();
  await active(false); await active(true); expect(cameras()).toHaveLength(1); const calls = native.support.mock.calls.length;
  await active(false); await active(true); expect(cameras()).toHaveLength(0); expect(native.support).toHaveBeenCalledTimes(calls);
});
it('rechecks revoked grants on live resume without prompting', async () => {
  await mount(); await layout(); await start(); await ready(); await active(false);
  native.get.mockResolvedValue({ ...granted, granted: false, canAskAgain: false, status: 'denied' }); await active(true);
  expect(cameras()).toHaveLength(0); expect(native.request).not.toHaveBeenCalled(); expect(copy()).toContain(translations.t('destinationAr.permission'));
});
it('keeps permission-attempt ownership outside the navigator and requires explicit retry after settlement', async () => {
  native.get.mockResolvedValue({ ...granted, granted: false, status: 'denied' });
  const request = Promise.withResolvers<typeof granted>(); native.request.mockReturnValueOnce(request.promise);
  await mount(); await layout(); await start(); await press('camera.allow'); await active(false); await active(true);
  await act(async () => request.resolve(granted)); expect(cameras()).toHaveLength(0); expect(native.request).toHaveBeenCalledOnce();
  native.get.mockResolvedValue(granted); await press('common.retry'); await settle(); expect(cameras()).toHaveLength(1);
});
it('expires at five minutes, prevents fresh remote entry and closes before Exit navigation', async () => {
  await mount(); await layout(); await start(); await ready(); await active(false); native.eligible = false;
  await act(async () => { await vi.advanceTimersByTimeAsync(300000); }); await active(true); expect(cameras()).toHaveLength(0);
  expect(copy()).toContain(translations.t('destinationSession.expired')); expect(cameras()).toHaveLength(0);
  await press('destinationAr.exit'); expect(router.back).toHaveBeenCalled();
});
it('keys real route ownership by authentication identity and never revives the former native frame', async () => {
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout(); await start(); await ready();
  native.principal = 'other-owner'; await update(); expect(cameras()).toHaveLength(0); expect(copy()).not.toContain(translations.t('destinationAr.idle'));
  expect(native.support).toHaveBeenCalledOnce(); native.principal = null; await update(); expect(cameras()).toHaveLength(0); expect(copy()).toContain(translations.t('destinationAr.unavailable'));
});
it.each(['en', 'ja', 'ko'])('maps %s entry/setup failures and language changes to real resources with explicit recovery', async locale => {
  await translations.changeLanguage(locale); native.eligible = false; await mount(); await layout(); await start();
  expect(copy()).toContain(translations.t('destinationAr.errors.entry-ineligible'));
  await act(async () => { await translations.changeLanguage(locale === 'en' ? 'ja' : 'en'); }); expect(copy()).toContain(translations.t('destinationAr.errors.entry-ineligible'));
  native.eligible = true; native.support.mockImplementationOnce(() => { throw new Error('PRIVATE_NATIVE_ERROR'); });
  await press('common.retry'); expect(copy()).toContain(translations.t('destinationAr.errors.failed')); expect(copy()).not.toContain('PRIVATE_NATIVE_ERROR');
  await press('common.retry'); await settle(); expect(cameras()).toHaveLength(1);
});
it('retires lazy-load rejection after blur instead of reviving an abandoned attempt', async () => {
  const module = Promise.withResolvers<never>(); native.load.mockReturnValueOnce(module.promise);
  await mount(); await layout(); await press('destinationAr.start'); await active(false); await active(true);
  await act(async () => module.reject(new Error('PRIVATE_BUNDLE_FAILURE'))); expect(cameras()).toHaveLength(0); expect(copy()).not.toContain('PRIVATE_BUNDLE_FAILURE');
  expect(copy()).toContain(translations.t('destinationAr.interrupted'));
});

it('uses the installed focus snapshot and releases rendering through navigation blur and delayed return', async () => {
  native.focused = false; await mount(); await layout(); await press('destinationAr.start'); expect(native.support).not.toHaveBeenCalled();
  native.focused = true; await update(); await start(); await ready(); native.focused = false; await update(); expect(cameras()).toHaveLength(0);
  await act(async () => native.transitions.get('transitionStart')?.forEach(cb => cb({ data: { closing: false } })));
  native.focused = true; await update(); expect(cameras()).toHaveLength(0);
  await act(async () => native.transitions.get('transitionEnd')?.forEach(cb => cb({ data: { closing: false } }))); await settle(); expect(cameras()).toHaveLength(1);
});
it('closes a live admission before Exit even when navigation disposal is delayed', async () => {
  await mount(); await layout(); await start(); await ready(); const oldReady = tree!.root.findByType('native-scene' as React.ElementType).props.onCameraTransformUpdate;
  await press('destinationAr.exit'); expect(cameras()).toHaveLength(0); expect(router.back).toHaveBeenCalled();
  await act(async () => oldReady({ position: [10, 2, 0], forward: [1, 0, 0] })); expect(cameras()).toHaveLength(0);
  const checks = native.support.mock.calls.length; await press('common.retry'); expect(native.support).toHaveBeenCalledTimes(checks);
});
it('bounds delayed native code loading and rejects a late completion without granting admission', async () => {
  const module = Promise.withResolvers<typeof import('./destination-ring-scene').DestinationRingSceneHost>(); native.load.mockReturnValueOnce(module.promise);
  await mount(); await layout(); await press('destinationAr.start'); expect(cameras()).toHaveLength(0);
  await act(async () => { await vi.advanceTimersByTimeAsync(20000); }); expect(copy()).toContain(translations.t('destinationAr.errors.startup-timeout'));
  await act(async () => module.resolve((await import('./destination-ring-scene')).DestinationRingSceneHost)); await settle(); expect(cameras()).toHaveLength(0); expect(native.gate).not.toHaveBeenCalled();
});
it('maps an active module failure to a localized fallback and permits explicit recovery', async () => {
  native.load.mockRejectedValueOnce(new Error('PRIVATE_MODULE_ERROR')); await mount(); await layout(); await start();
  expect(copy()).toContain(translations.t('destinationAr.errors.failed')); expect(copy()).not.toContain('PRIVATE_MODULE_ERROR');
  await press('common.retry'); await settle(); expect(cameras()).toHaveLength(1);
});
it.each(['destinationId', 'admissionId'] as const)('invalidates restoration when %s changes within a retained owner', async field => {
  let selectedIdentity = identity; await mount(() => React.createElement(DestinationArSessionExperience, { identity: selectedIdentity, freshEligible: native.gate }));
  await layout(); await start(); await ready(); await active(false); selectedIdentity = { ...identity, [field]: 'other-development' }; await active(true);
  expect(cameras()).toHaveLength(0); expect(native.support).toHaveBeenCalledOnce();
});

it.each(['en', 'ja', 'ko'])('offers %s explicit Retry for prolonged tracking loss and restores the panel in a fresh native frame', async locale => {
  await translations.changeLanguage(locale);
  expect(translations.getResource(locale, 'translation', 'destinationSession.retryTracking')).toBeTruthy();
  await mount(); await layout(); await start(); await ready(); native.gate.mockClear(); await click('ring-tile-history'); await finish(); await click('ring-action-next');
  const page = text('ring-page-indicator'); await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  await act(async () => { await vi.advanceTimersByTimeAsync(6000); }); expect(native.support).toHaveBeenCalledOnce(); expect(cameras()).toHaveLength(1);
  native.eligible = false; await press('destinationSession.retryTracking'); await settle(); expect(node('ring-focused-panel')).toBeUndefined();
  await ready([9, 2, 1], [0, 0, 1]); expect(node('ring-focused-panel').props.position).toEqual([9, 2, 3.25]); expect(text('ring-page-indicator')).toBe(page);
  expect(native.gate).not.toHaveBeenCalled(); expect(native.get).toHaveBeenCalledTimes(2); expect(native.request).not.toHaveBeenCalled();
});
it('does not automatically repeat an interrupted explicit tracking recovery', async () => {
  await mount(); await layout(); await start(); await ready(); await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(1, 1));
  await press('destinationSession.retryTracking'); await settle(); expect(cameras()).toHaveLength(1); await active(false); await active(true);
  expect(cameras()).toHaveLength(0); expect(native.support).toHaveBeenCalledTimes(2); await press('common.retry'); await settle(); expect(native.support).toHaveBeenCalledTimes(3);
});
it('waits for fresh route eligibility before its first native mount, then retains the established exemption', async () => {
 let entryReady = false; const established = vi.fn();
 child = () => <DestinationArSessionExperience identity={identity} freshEligible={() => native.eligible} entryReady={entryReady} onEstablished={established} />;
 await mount(); await layout(); await start();
 expect(cameras()).toHaveLength(0);
 entryReady = true; await update(); await ready();
 expect(established).toHaveBeenCalledOnce(); expect(cameras()).toHaveLength(1);
 entryReady = false; native.eligible = false; await update();
 expect(cameras()).toHaveLength(1);
});
it('retires interrupted initial mounting instead of automatically recreating a pending native view', async () => {
 let entryReady = true;
 child = () => <DestinationArSessionExperience identity={identity} freshEligible={() => native.eligible} entryReady={entryReady} />;
 await mount(); await layout(); await start(); expect(cameras()).toHaveLength(1);
 entryReady = false; await update(); expect(cameras()).toHaveLength(0);
 entryReady = true; await update(); expect(cameras()).toHaveLength(0);
 await press('common.retry'); await settle(); expect(cameras()).toHaveLength(1);
});
it('cannot promote pending startup to live when fresh eligibility fails at first tracking-ready', async () => {
 const established = vi.fn(); child = () => <DestinationArSessionExperience identity={identity} freshEligible={() => native.eligible} onEstablished={established} />;
 await mount(); await layout(); await start(); native.eligible = false; await ready();
 expect(established).not.toHaveBeenCalled(); expect(cameras()).toHaveLength(0);
});
it.each(['en', 'ko', 'ja'])('offers a fresh map handoff instead of an unrecoverable expired Retry in %s', async language => {
 const returned = vi.fn(); const exited = vi.fn(); await translations.changeLanguage(language);
 child = () => <DestinationArSessionExperience identity={identity} freshEligible={() => native.eligible} onReturn={returned} onExit={exited} />;
 await mount(); await layout(); await start(); await ready(); await active(false);
 await act(async () => { vi.advanceTimersByTime(300000); }); await active(true);
 expect(copy()).toContain(translations.t('destinationSession.expired'));
 expect(tree!.root.findAllByType('button').some(button => button.props.accessibilityLabel === translations.t('common.retry'))).toBe(false);
 expect(cameras()).toHaveLength(0);
 await press('arrival.returnToMap'); expect(returned).toHaveBeenCalledOnce(); expect(exited).toHaveBeenCalledOnce();
});
it('keeps local earned-progress recovery feedback visible after tracking-ready', async()=>{
 await mount(()=>React.createElement(DestinationArSessionExperience,{identity,freshEligible:native.gate,progressFeedback:React.createElement('text',null,'journal-save-recovery')}));await layout();await start();await ready();expect(copy()).toContain('journal-save-recovery');
});

it('deploys a return entrance briefly and settles immediately on tracking loss without replay', async () => {
  native.getItem.mockImplementation(async key => key.startsWith('argala.ar-') ? 'complete' : null);
  await mount(); await layout(); await start(); await ready([0, 2, 0], [0, 0, -1], false);
  expect(node('cinematic-history')).toBeDefined();
  await act(async () => { await vi.advanceTimersByTimeAsync(649); });
  expect(node('ring-tile-history').props.onClick).toBeUndefined();
  await act(async () => { await vi.advanceTimersByTimeAsync(1); }); await ready();
  expect(node('cinematic-history')).toBeUndefined();
  await click('ring-tile-history'); await finish();
  const transform = node('ring-focused-panel').props.position;
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  await ready(); expect(node('cinematic-history')).toBeUndefined();
  expect(node('ring-focused-panel').props.position).toEqual(transform);
});
it('keeps the same native navigator while retrying an intro-history storage failure during deployment', async () => {
  native.getItem.mockImplementation(async key => { if (key.startsWith('argala.ar-cinematic')) throw new Error('PRIVATE'); return null; });
  await mount(); await layout(); await start(); await ready([0, 2, 0], [0, 0, -1], false);
  const camera = cameras()[0]; const read = Promise.withResolvers<string | null>(); native.getItem.mockReturnValue(read.promise);
  await act(async () => { void tree!.root.findAllByType('button').find(node => node.props.accessibilityLabel === translations.t('common.retry'))!.props.onPress(); });
  expect(cameras()[0]).toBe(camera);
  await act(async () => read.resolve(null)); expect(cameras()[0]).toBe(camera);
});

it.each(['en', 'ja', 'ko'])('loads development samples before native startup with localized %s failure and explicit retry', async locale => {
  await translations.changeLanguage(locale);
  const pending = Promise.withResolvers<never>(); native.gallery.mockReturnValueOnce(pending.promise);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title');
  expect(copy()).toContain(translations.t('common.loading'));
  expect(native.getItem).not.toHaveBeenCalled(); expect(native.support).not.toHaveBeenCalled(); expect(native.load).not.toHaveBeenCalled();
  await act(async () => pending.reject(new Error('PRIVATE_ASSET_ERROR')));
  expect(copy()).toContain(translations.t('destinationRing.contentFailed')); expect(copy()).not.toContain('PRIVATE_ASSET_ERROR');
  await act(async () => { await translations.changeLanguage(locale === 'en' ? 'ja' : 'en'); });
  expect(copy()).toContain(translations.t('destinationRing.contentFailed')); expect(native.gallery).toHaveBeenCalledOnce();
  await press('common.retry'); expect(native.gallery).toHaveBeenCalledTimes(2);
  await layout(); await start(); await ready(); expect(cameras()).toHaveLength(1);
});
it('retires development sample completion when its principal leaves', async () => {
  const pending = Promise.withResolvers<never>(); native.gallery.mockReturnValueOnce(pending.promise);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); native.principal = null; await update();
  await act(async () => pending.reject(new Error('RETIRED_ASSET_ERROR')));
  expect(copy()).toContain(translations.t('destinationAr.unavailable')); expect(copy()).not.toContain(translations.t('destinationRing.contentFailed'));
  expect(native.getItem).not.toHaveBeenCalled(); expect(native.support).not.toHaveBeenCalled();
});

it.each(['en', 'ja', 'ko'])('bounds unresolved %s gallery loading and retires its late completion after explicit retry', async locale => {
  await translations.changeLanguage(locale);
  const pending = Promise.withResolvers<readonly import('./ring-content').RingContent[]>(); native.gallery.mockReturnValueOnce(pending.promise);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title');
  await act(async () => { await vi.advanceTimersByTimeAsync(20000); });
  expect(copy()).toContain(translations.t('destinationRing.contentFailed'));
  expect(native.support).not.toHaveBeenCalled();
  await press('common.retry'); await layout();
  await act(async () => pending.resolve([]));
  await start(); await ready(); expect(cameras()).toHaveLength(1);
});

it.each(['en', 'ja', 'ko'])('previews the full development entrance in %s without clearing history or replaying on tracking recovery', async locale => {
  await translations.changeLanguage(locale);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout();
  await press('destinationStories.previewEntrance'); await settle(); await ready([0, 2, 0], [0, 0, -1], false);
  expect(tree!.root.findAllByType('node' as React.ElementType).filter(item => item.props.testID === 'cinematic-emblem')).toHaveLength(1);
  await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
  expect(tree!.root.findAllByType('node' as React.ElementType).filter(item => item.props.testID === 'cinematic-emblem')).toHaveLength(0);
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  await ready(); expect(tree!.root.findAllByType('node' as React.ElementType).filter(item => item.props.testID === 'cinematic-emblem')).toHaveLength(0);
  expect(native.setItem).not.toHaveBeenCalledWith(expect.stringContaining('ar-cinematic'), expect.anything());
});

it('keeps the development entrance preview out of verified destination admission', async () => {
  await mount(() => React.createElement(DestinationArSessionExperience, { identity: { ...identity, provenance: 'verified' }, freshEligible: native.gate }));
  expect(tree!.root.findAllByProps({ accessibilityLabel: translations.t('destinationStories.previewEntrance') })).toHaveLength(0);
  expect(native.get).not.toHaveBeenCalled(); expect(native.support).not.toHaveBeenCalled();
});

const auditionClip = (source: number) => ({ source, rightsReference: 'Synthetic rights', approvalReference: 'Synthetic audition request only', previewOnly: true as const });
const auditionManifest = { voices: { en: auditionClip(201), ja: auditionClip(202), ko: auditionClip(203) }, effects: { deployed: auditionClip(204), focused: auditionClip(205), trackingLost: auditionClip(206), pageChanged: auditionClip(207), closed: auditionClip(208) } };
it.each(['en', 'ja', 'ko'])('auditions %s voice on explicit full preview and plays event effects without stale native finishes interrupting them', async locale => {
  native.audio.mockResolvedValue(auditionManifest); await translations.changeLanguage(locale);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout(); await press('destinationStories.previewEntrance'); await settle(); await ready([0, 2, 0], [0, 0, -1], false);
  const sound = () => tree!.root.findAllByType('viro-sound' as React.ElementType)[0];
  expect(sound().props.source).toBe(auditionManifest.voices[locale as 'en' | 'ja' | 'ko'].source);
  const oldFinish = sound().props.onFinish; await act(async () => oldFinish());
  await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
  expect(sound().props.source).toBe(204); await act(async () => sound().props.onFinish());
  await ready(); await click('ring-tile-history'); await finish(); expect(sound().props.source).toBe(205);
  await act(async () => oldFinish()); expect(sound().props.source).toBe(205);
  await act(async () => sound().props.onFinish()); await click('ring-action-next'); expect(sound().props.source).toBe(207);
  await act(async () => sound().props.onFinish()); await click('ring-action-close'); await finish(); expect(sound().props.source).toBe(208);
  await active(false); expect(sound()).toBeUndefined();
});
it('retires a pending close cue when tracking is interrupted while preserving accepted close', async () => {
  native.audio.mockResolvedValue(auditionManifest);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout(); await start(); await ready();
  const sounds = () => tree!.root.findAllByType('viro-sound' as React.ElementType);
  expect(sounds()[0].props.source).toBe(204);
  await act(async () => sounds()[0].props.onFinish());
  await click('ring-tile-history'); await finish();
  expect(sounds()[0].props.source).toBe(205);
  await act(async () => sounds()[0].props.onFinish());

  await click('ring-action-close');
  await act(async () => tree!.root.findByType('native-scene' as React.ElementType).props.onTrackingUpdated(2, 1));
  await finish();
  await ready();
  expect(node('ring-focused-panel')).toBeUndefined();
  expect(sounds()).toHaveLength(0);
});
it('keeps failed optional audition loading from blocking native entry or exposing diagnostic messages', async () => {
  native.audio.mockRejectedValue(new Error('PRIVATE_AUDIO_ERROR'));
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout(); await start(); await ready();
  expect(cameras()).toHaveLength(1); expect(copy()).not.toContain('PRIVATE_AUDIO_ERROR');
});
it('starts AR while optional audio is pending and accepts late effects without remounting or speaking late', async () => {
  const pending = Promise.withResolvers<typeof auditionManifest>(); native.audio.mockReturnValueOnce(pending.promise);
  await mount(() => React.createElement(SessionRoute)); await press('destinationRing.title'); await layout(); await start(); await ready();
  const camera = cameras()[0];
  await act(async () => pending.resolve(auditionManifest)); expect(cameras()[0]).toBe(camera);
  expect(tree!.root.findAllByType('viro-sound' as React.ElementType)).toHaveLength(0);
  await click('ring-tile-history'); await finish();
  expect(tree!.root.findByType('viro-sound' as React.ElementType).props.source).toBe(205);
});

it('exposes contextual reading commands in the bounded screen toolbar and fences a retired chapter command', async () => {
  await mount(); await layout(); await start(); await ready();
  const sizes = () => tree!.root.findAllByType('button').filter(value => value.props.accessibilityLabel === translations.t('destinationRing.increaseTextSize'));
  expect(sizes()).toHaveLength(0);
  await click('ring-tile-history'); await finish();
  expect(sizes()).toHaveLength(1);
  expect(node('ring-action-larger')).toBeUndefined();
  const retired = sizes()[0].props.onPress; const camera = cameras()[0];
  await click('ring-action-larger'); expect(native.setItem).toHaveBeenCalledWith('argala.ar-reading.v1', expect.stringContaining('large'));
  expect(sizes()[0].props.disabled).toBe(true); expect(cameras()[0]).toBe(camera);
  await click('ring-action-close'); expect(sizes()).toHaveLength(0); await finish();
  await ready(); await click('ring-tile-overview'); await finish(); const writes = native.setItem.mock.calls.length;
  await act(async () => retired()); expect(native.setItem).toHaveBeenCalledTimes(writes);
  await press('destinationRing.help'); expect(sizes()).toHaveLength(0);
});

it.each(['en', 'ja', 'ko'])('keeps %s reading preference recovery in the screen toolbar through native remount', async locale => {
  await translations.changeLanguage(locale); native.setItem.mockRejectedValueOnce(new Error('PRIVATE_WRITE'));
  await mount(); await layout(); await start(); await ready(); await click('ring-tile-history'); await finish(); await click('ring-action-larger');
  expect(copy()).toContain(translations.t('destinationRing.save-failed')); expect(copy()).not.toContain('PRIVATE_WRITE');
  await active(false); await active(true); await settle(); await ready();
  expect(copy()).toContain(translations.t('destinationRing.save-failed'));
  await press('common.retry'); expect(copy()).not.toContain(translations.t('destinationRing.save-failed'));
});

it('restores an accepted closing transition as collapsed after background retirement', async () => {
  await mount(); await layout(); await start(); await ready(); await click('ring-tile-history'); await finish();
  await click('ring-action-next'); await click('ring-action-close');
  await active(false); await active(true); await settle(); await ready();
  expect(node('ring-focused-panel')).toBeUndefined(); expect(node('ring-tile-history')).toBeDefined();
  await click('ring-tile-history'); await finish(); expect(text('ring-page-indicator')).toMatch(/^2 /);
});

it('bounds short-screen reading failure recovery without changing native camera bounds', async () => {
  const originalScale = nativeUi.fontScale; nativeUi.fontScale = 1.5; native.setItem.mockRejectedValueOnce(new Error('PRIVATE'));
  try {
    await mount(); await layout(); await start(); await ready(); await click('ring-tile-history'); await finish(); await click('ring-action-larger');
    await act(async () => tree!.root.findByProps({ testID: 'destination-ar-scene' }).props.onLayout({ nativeEvent: { layout: { width: 320, height: 360 } } }));
    const bottom = tree!.root.findAllByType('safe-area' as React.ElementType).find(value => value.props.testID === 'ar-bottom-utilities')!;
    expect(bottom.props.style.maxHeight).toBe(144);
    expect(tree!.root.findByProps({ testID: 'ar-bottom-utility-body' })).toBeDefined();
    await act(async () => bottom.props.onLayout({ nativeEvent: { layout: { height: 144 } } }));
    const top = tree!.root.findAllByType('safe-area' as React.ElementType).find(value => value.props.testID === 'ar-top-utilities')!;
    expect(top.props.style.maxHeight).toBe(216);
    const cameraBounds = tree!.root.findAllByType('view').find(value => value.props.style?.position === 'absolute' && value.findAllByType('native-navigator' as React.ElementType).length === 1)!;
    expect(cameraBounds.props.style).toMatchObject({ width: 320, height: 360 });
    expect(tree!.root.findByType('photo-controls' as React.ElementType).props.running).toBe(true);
    await press('common.retry'); expect(copy()).not.toContain(translations.t('destinationRing.save-failed'));
  } finally { nativeUi.fontScale = originalScale; }
});


it('retires an Exhibit import on focus loss and principal replacement without borrowing the next owner', async () => {
  const late = Promise.withResolvers<typeof import('./destination-ring-scene').DestinationRingSceneHost>();
  const current = Promise.withResolvers<typeof import('./destination-ring-scene').DestinationRingSceneHost>();
  native.exhibit.mockReturnValueOnce(late.promise).mockReturnValueOnce(current.promise);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01');
  native.focused = false; await update();
  await act(async () => late.resolve((await import('./destination-ring-scene')).DestinationRingSceneHost)); await settle();
  expect(native.support).not.toHaveBeenCalled(); expect(cameras()).toHaveLength(0);
  native.focused = true; await update();
  expect(native.exhibit).toHaveBeenCalledTimes(2);
  native.principal = 'replacement-owner'; await update();
  // The new principal's loader fails explicitly; the retired owner's completion
  // cannot make it prepared or begin support/permission work.
  await act(async () => current.resolve((await import('./destination-ring-scene')).DestinationRingSceneHost)); await settle();
  expect(copy()).toContain(translations.t('arShowcase.title'));
  expect(copy()).not.toContain(translations.t('arShowcase.loadFailed'));
  expect(native.support).not.toHaveBeenCalled(); expect(cameras()).toHaveLength(0);
});

it.each(['en', 'ja', 'ko'])('localizes %s Exhibit failure and keeps explicit Retry and explicit Retry recovery', async locale => {
  native.exhibit.mockRejectedValueOnce(new Error('PRIVATE_EXHIBIT_ERROR'));
  await translations.changeLanguage(locale);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01'); await settle();
  expect(copy()).toContain(translations.t('arShowcase.loadFailed'));
  expect(copy()).not.toContain('PRIVATE_EXHIBIT_ERROR');
  native.exhibit.mockImplementationOnce(async () => (await import('./destination-ring-scene')).DestinationRingSceneHost);
  await press('common.retry'); await settle(); await layout();
  expect(copy()).not.toContain(translations.t('destinationAr.idle'));
  expect(native.support).not.toHaveBeenCalled();
  await start(); await ready(); expect(cameras()).toHaveLength(1);
  const key = tree!.root.findByType('photo-controls' as React.ElementType).props.sessionKey;
  expect(key).toContain('D01');
});

it('runs the actual D01 Exhibit host through the shared session and capture services', async () => {
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D01')!);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01'); await settle();
  await layout(); await start(); await ready();
  const bay = node('ring-tile-chapter-2').props.position as number[];
  expect(Math.atan2(bay[0], -bay[2]) * 180 / Math.PI).toBeCloseTo(65);
  expect(Math.hypot(bay[0], bay[2])).toBeCloseTo(2.45);
  expect(node('exhibit-gallery-entry')).toBeDefined();
  expect(tree!.root.findAllByProps({ testID: 'exhibit-gallery-cover' })).toHaveLength(1);
  expect(tree!.root.findByProps({ testID: 'exhibit-gallery-cover' }).props.resizeMode).toBe('ScaleToFit');
  await click('ring-tile-overview'); await finish();
  expect(node('ring-focused-panel').props.animation.name).toBe('argalaExhibitDanaoRingFocus');
  expect(node('ring-focused-panel').props.position).toEqual([0, 2, -2.25]);
  expect(tree!.root.findByType('photo-controls' as React.ElementType).props.capture).toBeTypeOf('function');
  await press('destinationAr.exit');
  expect(cameras()).toHaveLength(0);
  expect(copy()).toContain('Sabin Resort Hotel');
  expect(native.load).not.toHaveBeenCalled();
});

it('restores the native Exhibit gallery photo across background and commits Close before immediate retirement', async () => {
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D01')!);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01'); await settle();
  await layout(); await start(); await ready(); await click('exhibit-gallery-entry'); await finish();
  await click('ring-action-gallery-photo-next');
  expect(text('exhibit-photo-position')).toBe('Photo 2 / 7');
  await active(false); expect(cameras()).toHaveLength(0);
  await active(true); await settle(); await ready([3, 2, 1], [1, 0, 0]);
  expect(text('exhibit-photo-position')).toBe('Photo 2 / 7');
  expect(node('ring-focused-panel').props.position).toEqual([5.25, 2, 1]);
  const retainedClose = node('ring-action-close').props.onClick;
  await act(async () => { retainedClose(); native.active = false; tree!.update(wrapper()); });
  await settle(); expect(cameras()).toHaveLength(0);
  await active(true); await settle(); await ready();
  expect(node('ring-focused-panel')).toBeUndefined(); expect(node('exhibit-gallery-entry')).toBeDefined();
  await click('exhibit-gallery-entry'); await finish(); expect(text('exhibit-photo-position')).toBe('Photo 1 / 7');
  expect(tree!.root.findByType('photo-controls' as React.ElementType).props.capture).toBeTypeOf('function');
});

it.each(['ja', 'ko'])('keeps the %s gallery, text preferences and capture owner stable through Help', async locale => {
  await translations.changeLanguage(locale);
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D01')!);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01'); await settle();
  await layout(); await start(); await ready(); await click('exhibit-gallery-entry'); await finish();
  const camera = cameras()[0]; const captureKey = tree!.root.findByType('photo-controls' as React.ElementType).props.sessionKey;
  await press('destinationRing.increaseTextSize');
  const image = tree!.root.findByProps({ testID: 'ring-gallery-image' }).props.source;
  await press('destinationRing.help'); expect(cameras()[0]).toBe(camera);
  expect(node('ring-action-gallery-photo-next').props.onClick).toBeUndefined();
  await press('destinationStories.dismissHelp'); await ready();
  expect(tree!.root.findByProps({ testID: 'ring-gallery-image' }).props.source).toBe(image);
  expect(text('exhibit-gallery-heading')).toBe(translations.t('presentation.galleryTitle'));
  expect(tree!.root.findByType('photo-controls' as React.ElementType).props.sessionKey).toBe(captureKey);
});


it.each(destinationIds)('opens only the explicitly selected %s Exhibit with its own gallery and session identity', async id => {
  native.exhibit.mockImplementationOnce(async selected => (await import('./exhibit-ring-scene')).getExhibitSceneHost(selected));
  await mount(() => React.createElement(ShowcaseScreen));
  for (const destination of destinationIds) expect(copy()).toContain(destinationName(getDestination(destination)!));
  await selectDestination(id); await settle();
  expect(native.exhibit).toHaveBeenCalledWith(id); expect(native.support).not.toHaveBeenCalled();
  await layout(); await start(); await ready();
  expect(cameras()).toHaveLength(1); expect(node('exhibit-gallery-entry')).toBeDefined();
  const photoControls = tree!.root.findAllByType('photo-controls' as React.ElementType);
  if (id === 'D10') expect(photoControls).toHaveLength(0);
  else expect(photoControls[0].props.sessionKey).toContain(id);
  await click('exhibit-gallery-entry'); await finish();
  await click('ring-action-gallery-photo-next');
  const source = tree!.root.findByProps({ testID: 'ring-gallery-image' }).props.source;
  await active(false); expect(cameras()).toHaveLength(0);
  await active(true); await settle(); await ready();
  expect(tree!.root.findByProps({ testID: 'ring-gallery-image' }).props.source).toBe(source);
  await click('ring-action-close'); await finish(); await press('destinationAr.exit');
  for (const destination of destinationIds) expect(copy()).toContain(destinationName(getDestination(destination)!));
  expect(native.load).not.toHaveBeenCalled();
});

it('keeps a showcase stamp when accepted native readiness and background occur in the same turn', async () => {
  native.exhibit.mockImplementationOnce(async () => (await import('./exhibit-ring-scene')).getExhibitSceneHost('D01')!);
  await mount(() => React.createElement(ShowcaseScreen)); await selectDestination('D01'); await settle(); await layout(); await start();
  const scene = tree!.root.findByType('native-scene' as React.ElementType);
  await act(async () => {
    scene.props.onTrackingUpdated(3, 1);
    scene.props.onCameraTransformUpdate({ position: [0, 2, 0], forward: [0, 0, -1] });
    native.active = false; tree!.update(wrapper());
  });
  await active(true); await press('destinationAr.exit');
  expect(copy()).toContain(translations.t('arShowcase.passportCount', { count: 1, total: 10 }));
});
