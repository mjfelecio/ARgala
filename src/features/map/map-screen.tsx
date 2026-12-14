import { featuredBookmarkAliases } from '@/features/journal/bookmark-aliases';
import { useAuth } from '@/features/auth/provider';
import { useBookmarkPinClock } from './use-bookmark-pin-clock';
import { displayGooglePlaceId } from '@/features/destinations/google-place-associations';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Constants from 'expo-constants';
import { SavePlaceAction, JournalFeedback } from '@/features/journal/actions';
import { router, useIsFocused, useLocalSearchParams } from 'expo-router';
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { FocusedStatusBar } from '@/features/navigation/focused-status-bar';
import { homeSheetGeometry, MAP_SHEET_OVERLAP } from './sheet-geometry';
import { useExplorerMapStyle } from './map-style';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_GOOGLE, type PoiClickEvent } from 'react-native-maps';
import { useTranslation } from 'react-i18next';
import { destinationName, getDestination, listDestinations, type Destination } from '@/features/destinations/catalog';
import { useDestinationLookup } from '@/features/destination-content/context';
import { featuredMapPlace, matchedFeaturedDestination } from '@/features/destinations/map-selection';
import { destinationToRoutePlace } from '@/features/destinations/routing';
import { useDestinationProximity } from '@/features/destinations/use-destination-proximity';
import { approvedArContent } from '@/features/destinations/ar-content';
import { useArAdmission, useAdmissionSnapshot, useAdmissionSource } from '@/features/destination-ar/admission-context';
import { simulateArEntry } from '@/features/destination-ar/simulation-loader';
import { isViroSpikeEnabled } from '@/features/destination-ar/dev-guard';
import { ArrivalInvitation } from '@/features/destinations/arrival-invitation';
import { useEntranceArrival } from '@/features/destinations/entrance-arrival-context';
import { EntranceArrivalGuidance } from '@/features/destinations/entrance-arrival-guidance';
import { ArrivalFieldPanel } from '@/features/destinations/arrival-field-panel';
import { ArrivalUnlock, ArrivalUnlockPreview } from '@/features/destinations/arrival-unlock';
import { createRoutePreviewIntent } from '@/features/directions/route-preview-intent';
import { distanceMeters, isCoordinate, type Coordinate } from '@/features/location/geo';
import { LocationStatus } from '@/features/location/status';
import { useDeviceLocation } from '@/features/location/use-device-location';
import { placeSelectionOptions } from '@/features/places/selection';
import { detailsRequestSchema } from '../../../supabase/functions/_shared/contracts';
import { areaFromBounds, type SearchRegion } from './search-state';
import type { PlacesSearch, SearchCategory } from '../../../supabase/functions/_shared/contracts';
import { placesService, type Place } from '@/features/places/service';
import { availablePlaceDetails, useAvailablePlaceDetailsSnapshot, placeDetailsOptions } from '@/features/places/details-cache';
import { useSettings } from '@/features/settings/provider';
import { useAppActive } from '@/lib/use-app-active';
import { edgeErrorMessageKey } from '@/lib/edge-error';
import { Notice, Screen } from '@/ui/shared';
import { Button } from 'heroui-native/button';
import { useCSSVariable, useResolveClassNames, withUniwind } from 'uniwind';

import { HomePlaceSheet, type HomePlaceSheetState } from './place-sheet';
import { HomeMapControls } from './home-map-controls';
import { DaytimeGallery } from '@/features/destinations/daytime-gallery';
import { useJournal } from '@/features/journal/context';
import { claimMapSelectionIntent, type MapSelectionIntent, type PlaceSelectionSeed } from '@/features/places/map-selection-intent';
import { googleMapsPlaceUrl } from '@/features/places/maps-url';
import { savedMapMarkers } from './saved-map-markers';
import { StatusRow } from '@/ui/status-row';
import { MapRecenter } from './map-recenter';
import { PlaceCallout } from './place-callout';
import { ProviderAttributions, useOpenProviderLink } from './attributions';
import { FeaturedBoundaryOverlay } from './featured-boundary-overlay';

const StyledSafeAreaView = withUniwind(SafeAreaView);
const StyledMapView = withUniwind(MapView);
const featuredPin = require('../../../assets/map-pins/featured.png') as number;
const savedPin = require('../../../assets/map-pins/saved.png') as number;

function centerFeaturedDestination(map: MapView | null, destination: Destination) {
  if (!map || !destination.center) return;
  map.animateCamera({ center: destination.center, zoom: 17 }, { duration: 400 });
}

function nativePoiSeed(event: PoiClickEvent['nativeEvent']): PlaceSelectionSeed {
  return { providerId: event.placeId, name: event.name, ...(isCoordinate(event.coordinate) ? { coordinates: event.coordinate } : {}), capturedAt: Date.now() };
}

function LaunchControls() {
  const { t } = useTranslation();
  return <View className="flex-row flex-wrap justify-evenly gap-2 px-2"><Button variant="secondary" accessibilityLabel={t('destinations.title')} onPress={() => router.navigate('/destinations')}><Button.Label>{t('destinations.title')}</Button.Label></Button></View>;
}
export default function MapScreen() {
  const { t } = useTranslation();
  if (!Constants.expoConfig?.extra?.mapsConfigured) return <Screen><Notice>{t('map.missingKey')}</Notice><LaunchControls /></Screen>;
  return <LocatedMap />;
}
function incomingFeaturedDestination(id: unknown) {
  return getDestination(id === 'pilot-aclc' && !isViroSpikeEnabled() ? 'D10' : id);
}
function LocatedMap() {
  const params = useLocalSearchParams<{ featuredDestinationId?: string }>();
  const selected = incomingFeaturedDestination(params.featuredDestinationId);
  const { t } = useTranslation();
  const location = useDeviceLocation({ distanceIntervalMeters: 0 });
  // A tab refocus rechecks permissions and starts GPS again. Keep the existing
  // map and selection mounted while awaiting its next fix, without enabling
  // provider actions based on a retained position after a permission revocation.
  const [retainedPosition, setRetainedPosition] = useState(location.position ?? selected?.center ?? null);
  if (location.position && location.position !== retainedPosition) setRetainedPosition(location.position);
  else if (!retainedPosition && selected?.center) setRetainedPosition(selected.center);
  const position = location.position ?? retainedPosition ?? selected?.center ?? listDestinations().find(item => item.center)?.center ?? { latitude: 0, longitude: 0 };

  return <MapContent position={position} locationReady={Boolean(location.position)} accuracy={location.accuracy} locationStatus={<LocationStatus location={location} renderMessage={(message, busy) => <StatusRow busy={busy}>{message}</StatusRow>} renderRetry={onPress => <Button variant="outline" accessibilityLabel={t('location.retry')} onPress={onPress}><Button.Label>{t('location.retry')}</Button.Label></Button>} renderSettingsAction={onPress => <Button variant="ghost" accessibilityLabel={t('common.openSettings')} onPress={onPress}><Button.Label>{t('common.openSettings')}</Button.Label></Button>} />} location={location} />;
}
function MapContent({ position, locationReady, accuracy, locationStatus, location }: { location: ReturnType<typeof useDeviceLocation>; position: Coordinate; locationReady: boolean; accuracy: number | null; locationStatus: React.ReactNode }) {
  const { session } = useAuth();
  const signedIn = !!session;
  const accountId = session?.user.id;
  const insets = useSafeAreaInsets();
  const customMapStyle = useExplorerMapStyle();
  const { t } = useTranslation(); const { language, activationRadiusMeters, showFeaturedBoundaries } = useSettings();
  const queryClient = useQueryClient();
  const params = useLocalSearchParams<{ placeId?: string; featuredDestinationId?: string; selectionToken?: string }>();
  const parsedId = detailsRequestSchema.safeParse({ providerId: params.placeId, language });
  const incomingFeatured = incomingFeaturedDestination(params.featuredDestinationId) ?? (parsedId.success ? matchedFeaturedDestination({ provider: 'google', providerId: parsedId.data.providerId }) : null);
  const [featuredId, setFeaturedId] = useState(incomingFeatured?.id ?? null);
  const contentDestination = useDestinationLookup();
  const featured = contentDestination(featuredId);
  const incomingId = !incomingFeatured && parsedId.success ? parsedId.data.providerId : null;
  const journal = useJournal();
  const principalId = journal?.principalId ?? 'guest';
  const [pendingIntent, setPendingIntent] = useState<MapSelectionIntent | null>(null);
  const [selectionSeed, setSelectionSeed] = useState<PlaceSelectionSeed | null>(null);
  const [compactMeasurement, setCompactMeasurement] = useState<{ key: string; height: number } | null>(null);
  const mapInteracted = useRef(false);
  const hadLocation = useRef(locationReady);
  const active = useAppActive(); const focused = useIsFocused();
  const pinClock = useBookmarkPinClock(journal?.metadata, active);
  const interactionOwner = useRef({ alive: true, active, focused, principalId });
  useLayoutEffect(() => {
    interactionOwner.current = { alive: true, active, focused, principalId };
    return () => { interactionOwner.current = { alive: false, active: false, focused: false, principalId }; };
  }, [active, focused, principalId]);
  const canInteract = () => { const owner = interactionOwner.current; return owner.alive && owner.active && owner.focused && owner.principalId === principalId; };
  const map = useRef<MapView>(null);
  const admission = useArAdmission();
  const arInput = { running: active && focused, watcherStatus: location.watcherStatus ?? 'pending', sample: location.watcherSample ?? null } as const;
  const onsite = !!(featured && featured.id !== 'pilot-aclc');
  const arrival = useDestinationProximity(admission && onsite ? null : featured, arInput);
  const entranceArrival = useEntranceArrival(featured, arInput);
  const arSource = useAdmissionSource(admission, featured?.id ?? null, arInput, true);
  const snapshot = useAdmissionSnapshot(admission);
  const arrivalState = admission && onsite
    ? arInput.running && snapshot?.destinationId === featured?.id ? snapshot : null
    : arrival.state;
  const chapterCount = approvedArContent(featured, language).length;
  const contentReady = chapterCount > 0;
  const draftAr = !contentReady && featured?.id === 'pilot-aclc' && isViroSpikeEnabled();
  function launchAr() {
    if (!featured || !canInteract()) return;
    const entryToken = arSource.begin(draftAr ? 'draft' : 'approved', language);
    if (entryToken) router.push({ pathname: '/destination-ar/[destinationId]', params: { destinationId: featured.id, entryToken } });
  }
  async function simulateArrival() {
    if (!featured || !isViroSpikeEnabled() || (!contentReady && featured.id !== 'pilot-aclc')) return;
    const entryToken = await simulateArEntry(arSource, contentReady ? 'approved' : 'draft', language);
    if (entryToken) router.push({ pathname: '/destination-ar/[destinationId]', params: { destinationId: featured.id, entryToken } });
  }
  const previewNavigation = useRef(false);
  useEffect(() => { if (focused) previewNavigation.current = false; }, [focused]);
  const pendingHandoffCenter = useRef<string | null>(incomingId);
  const pendingFeaturedCenter = useRef<{ destination: Destination; appliedMapRevision?: number } | null>(null);
  const [mapReadyRevision, setMapReadyRevision] = useState(0);
  const mapReady = mapReadyRevision > 0;
  const window = useWindowDimensions();
  const [sceneSize, setSceneSize] = useState({ width: 0, height: 0 });
  const [headerHeight, setHeaderHeight] = useState(0);
  const sheetPosition = useSharedValue(0);
  const [sheetHeight, setSheetHeight] = useState(0);
  const gutter = useResolveClassNames('p-2').padding as number;
  const fitMargin = useResolveClassNames('p-8').padding as number;
  const routeColor = useCSSVariable('--color-route') as string;

  const [draftQuery, setDraftQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('all');
  const [visibleRegion, setVisibleRegion] = useState<SearchRegion | null>(null);
  const [committedRequest, setCommittedRequest] = useState<PlacesSearch | null>(null);
  const [cameraMoving, setCameraMoving] = useState(false);
  const cameraInMotion = useRef(false);
  const boundsRead = useRef<AbortController | null>(null);
  const [readingBounds, setReadingBounds] = useState(false);
  const [boundsFailed, setBoundsFailed] = useState(false);
  useLayoutEffect(() => () => {
    boundsRead.current?.abort();
  }, [active, focused, principalId, accountId, language]);
  const [selectedId, setSelectedId] = useState<string | null>(incomingId);
  const mapEnabled = active && focused && mapReady;
  const enabled = mapEnabled && locationReady;
  const [lastIncomingId, setLastIncomingId] = useState(incomingId);
  if (incomingId !== lastIncomingId) {
    setLastIncomingId(incomingId);
    if (incomingId && incomingId !== selectedId) { setSelectedId(incomingId); setFeaturedId(null); }
  }
  const [lastFeatured, setLastFeatured] = useState(incomingFeatured?.id);
  if (incomingFeatured?.id !== lastFeatured) {
    setLastFeatured(incomingFeatured?.id);
    if (incomingFeatured) { setFeaturedId(incomingFeatured.id); setSelectedId(null); }
  }
  useLayoutEffect(() => {
    if (!active || !focused) {
      pendingFeaturedCenter.current = null;
      return;
    }
    if (incomingFeatured) pendingFeaturedCenter.current = { destination: incomingFeatured };
  }, [active, focused, incomingFeatured]);
  const handoff = useQuery(placeSelectionOptions(selectedId));
  useEffect(() => {
    if ((!incomingId && !incomingFeatured) || !active || !focused) return;
    // Consume the handoff so closing and reopening the same POI works.
    router.setParams({ placeId: undefined, featuredDestinationId: undefined });
  }, [incomingId, incomingFeatured, active, focused]);
  const nearbyOptions = (request: PlacesSearch | null) => ({ networkMode: 'always' as const, queryKey: ['places', request && { query: request.query ?? '', category: request.category ?? 'all', area: request.area }, language], staleTime: 0,
    queryFn: () => {
      if (!request) throw new Error('An explicit search request is required.');
      return !request.query && request.category === 'all' && request.area
        ? placesService.nearby({ ...request.area, language }) : placesService.search({ ...request, language });
    } });
  const detailsOptions = (providerId: string | null) => ({ ...placeDetailsOptions(queryClient, providerId, language), staleTime: 0 });
  // Observe transient results without allowing focus, remounts or invalidation to spend provider calls.
  const nearby = useQuery({ ...nearbyOptions(committedRequest), enabled: false });
  const details = useQuery({ ...detailsOptions(selectedId), enabled: false });
  const maxSheetHeight = sceneSize.height > 0 ? Math.max(0, sceneSize.height - headerHeight - Math.min(fitMargin * 2, sceneSize.height)) : undefined;
  const selectionKey = featured?.id ?? selectedId ?? 'nearby';
  const currentSelectionKey = useRef(selectionKey);
  useLayoutEffect(() => { currentSelectionKey.current = selectionKey; }, [selectionKey]);
  const sheetGeometry = homeSheetGeometry(sceneSize.height || window.height, maxSheetHeight, !!selectedId || !!featured, window.fontScale ?? 1, compactMeasurement?.key === selectionKey ? compactMeasurement.height : undefined);
  const frameHeight = Math.max(1, Math.min(sceneSize.height, sceneSize.height - sheetGeometry.peek + MAP_SHEET_OVERLAP));
  // Android adds fit edgePadding to mapPadding. Reserve measured chrome once,
  // keeping Google logo/legal controls above the sheet through native sheet gestures.
  // Maps 1.27.2's native padding setter can dereference a null GoogleMap after
  // layout but before onMapReady. Omit the prop until this instance is ready.
  const topPadding = Math.min(headerHeight, Math.max(0, frameHeight - gutter));
  const mapPadding = { top: topPadding, bottom: Math.max(0, Math.min(sheetHeight - sheetGeometry.peek + MAP_SHEET_OVERLAP, frameHeight - topPadding - gutter)), left: gutter, right: gutter };
  const completeSnapshot = useAvailablePlaceDetailsSnapshot(queryClient, selectedId, language);
  const complete = completeSnapshot?.place;
  const seed = selectionSeed?.providerId === selectedId ? selectionSeed : null;
  const seededPlace: Place | null = seed?.coordinates ? { id: `google:${seed.providerId}`, providerId: seed.providerId, provider: 'google', name: seed.name ?? t('exploreCleanup.unnamed'), coordinates: seed.coordinates, attributions: [] } : null;
  const place = featured ? featuredMapPlace(featured, language) : complete ?? handoff.data ?? nearby.data?.find((item) => item.providerId === selectedId) ?? seededPlace;
  const savedMarkers = savedMapMarkers(journal?.state.bookmarks ?? [], journal?.metadata ?? {}, pinClock, visibleRegion);
  useEffect(() => {
    if (!mapEnabled || !locationReady || hadLocation.current) return;
    hadLocation.current = true;
    if (!mapInteracted.current && !selectedId && !featured) map.current?.animateToRegion({ ...position, latitudeDelta: 0.02, longitudeDelta: 0.02 }, 400);
  }, [mapEnabled, locationReady, selectedId, featured, position]);
  useEffect(() => {
    if (!params.selectionToken) return;
    if (!active) { claimMapSelectionIntent(queryClient, params.selectionToken, principalId); return; }
    if (!focused) return;
    const intent = claimMapSelectionIntent(queryClient, params.selectionToken, principalId);
    const owner = interactionOwner.current;
    let current = true;
    void Promise.resolve().then(() => {
      if (!current || interactionOwner.current !== owner || !owner.alive) return;
      router.setParams({ selectionToken: undefined });
      if (!intent || intent.providerId !== selectedId) return;
      mapInteracted.current = true;
      setSelectionSeed({ providerId: intent.providerId, name: intent.name ?? intent.place?.name, coordinates: intent.coordinates ?? intent.place?.coordinates, capturedAt: intent.capturedAt ?? intent.updatedAt });
      setPendingIntent(intent);
    });
    return () => { current = false; };
  }, [params.selectionToken, active, focused, principalId, selectedId, queryClient]);
  useEffect(() => {
    if (!pendingIntent) return;
    let current = true;
    void Promise.resolve().then(() => {
      if (!current) return;
      // Returning to focus/foreground or changing language cannot revive a command.
      if (!active || !focused || pendingIntent.principalId !== principalId || pendingIntent.providerId !== selectedId || pendingIntent.language && pendingIntent.language !== language || Date.now() < pendingIntent.createdAt || Date.now() - pendingIntent.createdAt >= 30000) { setPendingIntent(null); return; }
      if (!mapEnabled) return;
      setPendingIntent(null);
      if (signedIn && !availablePlaceDetails(queryClient, pendingIntent.providerId, language)) void queryClient.fetchQuery({ ...placeDetailsOptions(queryClient, pendingIntent.providerId, language), networkMode: 'always', staleTime: 0 }).catch(() => {});
    });
    return () => { current = false; };
  }, [pendingIntent, mapEnabled, active, focused, principalId, selectedId, queryClient, language, signedIn]);
  useLayoutEffect(() => { if (incomingId) pendingHandoffCenter.current = incomingId; }, [incomingId]);
  useEffect(() => {
    if (!mapEnabled || !place || pendingHandoffCenter.current !== place.providerId) return;
    map.current?.animateToRegion({ ...place.coordinates, latitudeDelta: 0.02, longitudeDelta: 0.02 }, 400);
    pendingHandoffCenter.current = null;
  }, [incomingId, mapEnabled, place]);
  useEffect(() => {
    const request = pendingFeaturedCenter.current;
    if (!mapEnabled || !map.current || !request || request.destination.id !== featuredId || request.appliedMapRevision === mapReadyRevision) return;
    // Android can restore a new GoogleMap after the retained Explore screen
    // has already regained focus. The first command can reach the old map.
    request.appliedMapRevision = mapReadyRevision;
    centerFeaturedDestination(map.current, request.destination);
  }, [incomingFeatured, featuredId, mapEnabled, mapReadyRevision]);
  useLayoutEffect(() => {
    if (!active || !focused) pendingHandoffCenter.current = null;
  }, [active, focused]);
  const open = useOpenProviderLink();
  function selectFeatured(destination: Destination) {
    if (!canInteract() || !mapEnabled) return;
    boundsRead.current?.abort();
    setBoundsFailed(false);
    mapInteracted.current = true;
    pendingHandoffCenter.current = null;
    pendingFeaturedCenter.current = null;
    setFeaturedId(destination.id);
    setSelectedId(null);
    setSelectionSeed(null);
    centerFeaturedDestination(map.current, destination);
  }
  function select(providerId: string | null, suppliedSeed?: PlaceSelectionSeed) {
    if (!canInteract()) return;
    boundsRead.current?.abort();
    setBoundsFailed(false);
    setPendingIntent(null);
    pendingHandoffCenter.current = null; pendingFeaturedCenter.current = null;
    if (providerId && (!mapEnabled || !detailsRequestSchema.safeParse({ providerId, language }).success)) return;
    mapInteracted.current = true;
    const matched = providerId ? matchedFeaturedDestination({ provider: 'google', providerId }) : null;
    setFeaturedId(matched?.id ?? null);
    setSelectedId(matched ? null : providerId);
    const known = nearby.data?.find(item => item.providerId === providerId);
    if (providerId && !suppliedSeed?.coordinates && !known) pendingHandoffCenter.current = providerId;
    setSelectionSeed(suppliedSeed ?? (known ? { providerId: known.providerId, name: known.name, coordinates: known.coordinates, capturedAt: nearby.dataUpdatedAt } : null));
    if (matched) return;
    if (signedIn && providerId && !availablePlaceDetails(queryClient, providerId, language)) void queryClient.fetchQuery({ ...detailsOptions(providerId), networkMode: 'always' }).catch(() => {});
  }
  function submitSearch(request: PlacesSearch) {
    if (!signedIn || !canInteract() || !mapEnabled || nearby.isFetching || !request.area) return;
    select(null); setBoundsFailed(false); setCommittedRequest(request);
    void queryClient.fetchQuery(nearbyOptions(request)).catch(() => {});
  }
  async function discover() {
    const instance = map.current;
    if (!signedIn || !canInteract() || !mapEnabled || !instance || cameraInMotion.current || boundsRead.current || nearby.isFetching) return;
    mapInteracted.current = true;
    const read = new AbortController();
    const owner = interactionOwner.current;
    boundsRead.current = read;
    setReadingBounds(true);
    setBoundsFailed(false);
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      const bounds = await Promise.race([
        new Promise<null>(resolve => {
          timeout = setTimeout(() => resolve(null), 2000);
          read.signal.addEventListener('abort', () => resolve(null), { once: true });
        }),
        Promise.resolve().then(() => instance.getMapBoundaries()),
      ]).catch(() => null);
      if (read.signal.aborted || interactionOwner.current !== owner || map.current !== instance) return;
      const area = areaFromBounds(bounds);
      if (area) submitSearch({ query: draftQuery.trim(), category, area });
      else setBoundsFailed(true);
    } finally {
      clearTimeout(timeout);
      boundsRead.current = null;
      if (interactionOwner.current.alive) setReadingBounds(false);
    }
  }
  function directions() {
    if (!signedIn || !canInteract() || !mapEnabled || !place || previewNavigation.current) return;
    const target = featured ? destinationToRoutePlace(featured, language) : place;
    if (!target) return;
    previewNavigation.current = true;
    const token = createRoutePreviewIntent(queryClient, target, undefined, 'map', language, featured?.id);
    router.push({ pathname: '/directions', params: { token } });
  }
  const signIn = signedIn ? undefined : () => { if (canInteract()) router.push('/sign-in'); };
  const searching = readingBounds || nearby.isFetching;
  const state: HomePlaceSheetState = searching ? 'loading' : boundsFailed ? 'failed' : selectedId || featured ? 'selected' : nearby.error ? 'failed' : nearby.isSuccess ? nearby.data.length ? 'results' : 'empty' : 'unsearched';
  const errorKey = boundsFailed ? 'search.areaUnavailable' : featured ? undefined : selectedId
    ? !complete && details.error ? edgeErrorMessageKey(details.error) : undefined
    : nearby.error ? edgeErrorMessageKey(nearby.error) : undefined;
  const attributedPlaces = [...(nearby.data ?? []), ...(details.data ? [details.data] : []), ...(handoff.data ? [handoff.data] : [])];
  return <StyledSafeAreaView className="flex-1 bg-surface" edges={['left', 'right']}>
    <FocusedStatusBar style="dark" />
    <View testID="home-map-scene" className="flex-1" onLayout={event => {
      const { width, height } = event.nativeEvent.layout;
      if (width > 0 && height > 0) setSceneSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
    }}>
    <StyledMapView ref={map} className="absolute inset-x-0 top-0" style={{ height: sceneSize.height > 0 ? frameHeight : '100%' }} provider={PROVIDER_GOOGLE} customMapStyle={customMapStyle} initialRegion={{ ...position, latitudeDelta: 0.02, longitudeDelta: 0.02 }}
      {...(mapReady ? { mapPadding } : {})} showsUserLocation={enabled} showsMyLocationButton={false} toolbarEnabled={false} onMapReady={() => {
        boundsRead.current?.abort();
        cameraInMotion.current = false;
        setCameraMoving(false);
        setMapReadyRevision(revision => revision + 1);
      }}
      onPanDrag={() => {
        boundsRead.current?.abort();
        mapInteracted.current = true;
        pendingHandoffCenter.current = null;
        pendingFeaturedCenter.current = null;
      }}
      onRegionChangeStart={(_region, details) => {
        boundsRead.current?.abort();
        cameraInMotion.current = true;
        setCameraMoving(true);
        if (details?.isGesture) mapInteracted.current = true;
      }}
      onRegionChangeComplete={(region: SearchRegion, details) => {
        if (details?.isGesture) pendingFeaturedCenter.current = null;
        cameraInMotion.current = false;
        setCameraMoving(false);
        setVisibleRegion(region);
      }}
      onPoiClick={({ nativeEvent }) => select(nativeEvent.placeId, nativePoiSeed(nativeEvent))}>
      {/* The Android map replaces occupied feature indices on insert. Rebuild the
          feature children together when the diagnostic prefix changes size. */}
      <Fragment key={showFeaturedBoundaries ? 'debug-features' : 'map-features'}>
        {showFeaturedBoundaries && <FeaturedBoundaryOverlay language={language} />}
        {listDestinations().filter(item => item.center).map(item => <Marker identifier={`featured:${item.id}`} key={`featured:${item.id}`} coordinate={item.center!} title={destinationName(item, language)} image={featuredPin} tracksViewChanges={false} zIndex={featured?.id === item.id ? 50 : 30} onPress={() => selectFeatured(item)}><PlaceCallout name={destinationName(item, language)} /></Marker>)}
        {savedMarkers.items.filter(item => !nearby.data?.some(result => result.providerId === item.reference.id) && selectedId !== item.reference.id).map(item => <Marker identifier={`saved:${item.reference.id}`} key={`saved:${item.reference.id}`} coordinate={item.pin.coordinates} title={item.name ?? t('exploreCleanup.unnamed')} image={savedPin} tracksViewChanges={false} zIndex={20} onPress={() => select(item.reference.id, { providerId: item.reference.id, name: item.name, coordinates: item.pin.coordinates, capturedAt: item.pin.capturedAt })}><PlaceCallout name={item.name ?? t('exploreCleanup.unnamed')} /></Marker>)}
        {nearby.data?.filter(item => !matchedFeaturedDestination(item)).map((item) => <Marker identifier={`google:${item.providerId}`} key={item.id} coordinate={item.coordinates} title={item.name} image={journal?.state.bookmarks.some(ref => ref.kind === 'google' && ref.id === item.providerId) ? savedPin : undefined} onPress={() => select(item.providerId)}><PlaceCallout name={item.name} /></Marker>)}
        {place && !nearby.data?.some((item) => item.providerId === place.providerId) && (!featured || featured.id === 'pilot-aclc') && <Marker identifier={`selected:${place.providerId}`} coordinate={place.coordinates} title={place.name} image={journal?.state.bookmarks.some(ref => ref.kind === 'google' && ref.id === place.providerId) ? savedPin : undefined} pinColor={featured ? routeColor : undefined} zIndex={50}><PlaceCallout name={place.name} /></Marker>}
      </Fragment>
    </StyledMapView>
    <View style={{ paddingTop: insets.top }} pointerEvents="box-none">
    <HomeMapControls onSearchNearby={() => void discover()} canSearch={mapEnabled && !cameraMoving} searching={searching}
      onSignIn={signIn}
      query={draftQuery} onQueryChange={setDraftQuery} category={category} onCategoryChange={setCategory}
      onSearchArea={() => void discover()} canSearchArea={mapEnabled && !cameraMoving}
      onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height + insets.top)}
      onOpenAr={() => router.navigate('/ar')} onOpenDestinations={() => router.navigate('/destinations')}
      onOpenSavedPlaces={() => { if (canInteract()) router.navigate('/saved-places'); }} />
    </View>
    <MapRecenter disabled={!enabled} position={sheetPosition} onPress={() => {
      if (!enabled || !canInteract()) return;
      boundsRead.current?.abort();
      mapInteracted.current = true;
      pendingFeaturedCenter.current = null;
      map.current?.animateToRegion({ ...position, latitudeDelta: 0.02, longitudeDelta: 0.02 }, 400);
    }} />
    <HomePlaceSheet saveAction={<>{featured ? <SavePlaceAction variant="outline" className="h-auto min-h-12 w-full py-3" reference={{kind:'featured',id:featured.id}} aliases={featuredBookmarkAliases(featured.id, journal?.state.bookmarks ?? [])} /> : selectedId ? <SavePlaceAction variant="outline" className="h-auto min-h-12 w-full py-3" reference={{kind:'google',id:selectedId}} placeName={place?.name ?? seed?.name} pin={place && (completeSnapshot?.updatedAt ?? seed?.capturedAt) ? { coordinates: place.coordinates, capturedAt: completeSnapshot?.updatedAt ?? seed!.capturedAt! } : undefined} /> : null}<JournalFeedback/></>} geometry={sheetGeometry} animatedPosition={sheetPosition} key={selectionKey} state={state} selectedPlace={place ?? null} selectionName={seed?.name} hasSelection={!!selectedId || !!featured}
      onSignIn={signIn} featured={!!featured} canRequest={mapEnabled && !!place && (!featured || !!destinationToRoutePlace(featured))} canLoadDetails={mapEnabled} resultCount={nearby.data?.length ?? 0} errorKey={errorKey}
      resultRadiusMeters={committedRequest?.area?.radiusMeters} canRetrySearch={mapEnabled && (!boundsFailed || !cameraMoving)}
      detailsLoaded={!!complete || !!featured} detailsLoading={details.isFetching} mapLoading={!mapReady}
      locationStatus={locationStatus}
      extraStatus={<>
        {savedMarkers.truncated && <Text className="font-sans text-xs text-muted">{t('exploreCleanup.zoomSaved')}</Text>}
        <EntranceArrivalGuidance destination={featured} language={language} arrival={entranceArrival} />
        {featured && <ArrivalInvitation state={arrivalState} chapterCount={chapterCount} contentReady={contentReady} draft={draftAr} keepInline={onsite}
          onLaunch={admission && (onsite || isViroSpikeEnabled()) ? launchAr : undefined} onDismiss={arrival.dismiss} />}
        {__DEV__ && isViroSpikeEnabled() && active && focused && featured && <ArrivalFieldPanel destinationId={featured.id}
          read={arSource.fieldEvidence} contentReady={contentReady} entrance={entranceArrival.snapshot} />}
        {__DEV__ && isViroSpikeEnabled() && active && focused && featured && <ArrivalUnlockPreview key={JSON.stringify([principalId, featured.id])}
          destinationTitle={destinationName(featured, language)} language={language} />}
        {featured && admission && isViroSpikeEnabled() && (contentReady || featured.id === 'pilot-aclc') && <Button variant="outline" accessibilityLabel={t('arrival.simulate')} onPress={() => void simulateArrival()}><Button.Label>{t('arrival.simulate')}</Button.Label></Button>}
        {accuracy !== null && accuracy > activationRadiusMeters && <Notice>{t('location.approximate', { meters: Math.round(accuracy) })}</Notice>}
      </>}
      selectionMedia={featured?.media?.length ? <DaytimeGallery media={featured.media} variant="sheet" /> : undefined}
      selectionSummary={featured ? featured.copy?.[language]?.overview?.value ?? t('arrival.teaser') : place && locationReady ? t('exploreCleanup.distance', { meters: Math.round(distanceMeters(position, place.coordinates)) }) : undefined}
      onViewDetails={featured ? () => { if (canInteract()) router.navigate({ pathname: '/destinations/[destinationId]', params: { destinationId: featured.id } }); } : undefined}
      onCompactHeight={height => { if (currentSelectionKey.current === selectionKey) setCompactMeasurement(previous => previous?.key === selectionKey && Math.abs(previous.height - height) < 1 ? previous : { key: selectionKey, height }); }}
      onRetrySearch={() => { if (boundsFailed) void discover(); else if (committedRequest) submitSearch(committedRequest); }} onClosePlace={() => select(null)} onDetails={() => { if (!complete) select(selectedId, seed ?? undefined); }} onDirections={directions}
      onOpenGoogle={place || selectedId ? () => { if (canInteract()) open(place?.mapsUri ?? googleMapsPlaceUrl({ providerId: featured ? displayGooglePlaceId(featured.id) : selectedId ?? undefined, name: place?.name ?? seed?.name ?? selectedId ?? '', coordinates: place?.coordinates })); } : undefined}
      onMeasuredHeight={setSheetHeight} containerHeight={sceneSize.height} maxHeight={maxSheetHeight}
      attributions={attributedPlaces.some(place => place.attributions.length > 0) ? <ProviderAttributions places={attributedPlaces} /> : null} />
    {featured && onsite && <ArrivalUnlock eligible={active && focused && contentReady && arrivalState?.eligible === true}
      destinationTitle={destinationName(featured, language)} language={language} claimUnlock={arSource.claimUnlock} onLaunch={launchAr} />}
    </View>
  </StyledSafeAreaView>;
}
