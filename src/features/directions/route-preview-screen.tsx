import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import Constants from 'expo-constants';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Linking, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from 'heroui-native/button';
import { StatusRow } from '@/ui/status-row';
import { useThemeColor } from 'heroui-native/hooks';
import { useTranslation } from 'react-i18next';
import { withUniwind } from 'uniwind';
import { RoutePreviewLocationStatus } from './route-preview-location-status';
import { ProviderAttributions } from '@/features/map/attributions';
import { setPlaceSelection } from '@/features/places/selection';
import { useSettings } from '@/features/settings/provider';
import { approvedArContent } from '@/features/destinations/ar-content';
import { destinationName } from '@/features/destinations/catalog';
import { useDestinationLookup } from '@/features/destination-content/context';
import { useArAdmission, useAdmissionSnapshot, useAdmissionSource } from '@/features/destination-ar/admission-context';
import { simulateArEntry } from '@/features/destination-ar/simulation-loader';
import { isViroSpikeEnabled } from '@/features/destination-ar/dev-guard';
import { ArrivalInvitation } from '@/features/destinations/arrival-invitation';
import { useEntranceArrival } from '@/features/destinations/entrance-arrival-context';
import { EntranceArrivalGuidance } from '@/features/destinations/entrance-arrival-guidance';
import { ArrivalFieldPanel } from '@/features/destinations/arrival-field-panel';
import { ArrivalUnlock, ArrivalUnlockPreview } from '@/features/destinations/arrival-unlock';
import { createRoutePreviewIntent } from './route-preview-intent';
import { googleMapsNavigationUrl } from './google-maps-navigation';
import type { TravelMode } from '../../../supabase/functions/_shared/contracts';
import { useRoutePreview } from './use-route-preview';
import { RoutePreviewMap } from './route-preview-map';
import { routeSheetGeometry } from '@/features/map/sheet-geometry';
import { RoutePreviewSheet } from './route-preview-sheet';
import { FocusedStatusBar } from '@/features/navigation/focused-status-bar';
import { useSharedValue } from 'react-native-reanimated';
import { destinationIdForRoutePlace } from '@/features/destinations/routing';
import { useWalkingNavigation } from './use-walking-navigation';
import { useAuth } from '@/features/auth/provider';
import { Action, Notice, Screen } from '@/ui/shared';
import type { Coordinate } from '@/features/location/geo';

const StyledSafeAreaView = withUniwind(SafeAreaView);
const EMPTY_COORDINATES: Coordinate[] = [];
function RoutePreviewPrimary({ expanded, onHeight, children }: { expanded: boolean; onHeight(height: number): void; children: ReactNode }) {
  const mounted = useRef(false);
  useLayoutEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  return <View testID="route-preview-primary" className="gap-3" onLayout={event => {
    // A native event may retain a callback from the compact block after its
    // keyed replacement, expansion or unmount. Retire that mount at commit.
    if (!mounted.current || expanded) return;
    const height = event.nativeEvent.layout.height;
    if (Number.isFinite(height) && height > 0) onHeight(height);
  }}>{children}</View>;
}
export default function RoutePreviewScreen() {
  const { session } = useAuth();
  const { t } = useTranslation();
  const { token } = useLocalSearchParams();
  if (!session) return <Screen>
    <Notice>{t('service.signInDirections')}</Notice>
    <Action title={t('auth.signIn')} onPress={() => router.push('/sign-in')} />
  </Screen>;
  // Different URL intents have independent leases and native map readiness.
  return <Preview key={typeof token === 'string' ? token : ''} token={token} />;
}
function Preview({ token }: { token: unknown }) {
  const { t, i18n } = useTranslation();
  const client = useQueryClient();
  const configured = !!Constants.expoConfig?.extra?.mapsConfigured;
  const preview = useRoutePreview(token, configured);
  const { data, result, location, usable, running } = preview;
  const admission = useArAdmission(); const { language } = useSettings();
  const contentDestination = useDestinationLookup();
  const featuredId = data?.intent.featuredDestinationId;
  const featured = featuredId === 'pilot-aclc' && !isViroSpikeEnabled() ? null : contentDestination(featuredId);
  // A failed/expired preview may still offer an explicit development simulation.
  // Its foreground lease needs no GPS owner; absent GPS cannot grant real entry.
  const arInput = { running,
    watcherStatus: preview.locationEnabled ? location.watcherStatus : 'pending',
    sample: preview.locationEnabled ? location.watcherSample ?? null : null } as const;
  const entranceArrival = useEntranceArrival(featured, arInput);
  const arSource = useAdmissionSource(admission, featured?.id ?? null, arInput, true);
  const onsite = !!(featured && featured.id !== 'pilot-aclc');
  const snapshot = useAdmissionSnapshot(admission);
  const arrivalState = admission && onsite
    ? running && snapshot?.destinationId === featured?.id ? snapshot : null
    : preview.arrival.state;
  const chapterCount = approvedArContent(featured, language).length;
  const contentReady = chapterCount > 0; const draftAr = !contentReady && featured?.id === 'pilot-aclc' && isViroSpikeEnabled();
  function launchAr() {
    if (!featured) return;
    const entryToken = arSource.begin(draftAr ? 'draft' : 'approved', language);
    if (entryToken) router.push({ pathname: '/destination-ar/[destinationId]', params: { destinationId: featured.id, entryToken } });
  }
  async function simulateArrival() {
    if (!featured || !isViroSpikeEnabled() || (!contentReady && featured.id !== 'pilot-aclc')) return;
    const entryToken = await simulateArEntry(arSource, contentReady ? 'approved' : 'draft', language);
    if (entryToken) router.push({ pathname: '/destination-ar/[destinationId]', params: { destinationId: featured.id, entryToken } });
  }
  const coordinates = result?.coordinates ?? EMPTY_COORDINATES;
  const place = data?.intent.place;
  const displayedMode = data?.intent.mode ?? 'walking';
  const [draftMode, setDraftMode] = useState<TravelMode | null>(null);
  const desiredMode = draftMode ?? displayedMode;
  const linking = useRef(false); const [linkPending, setLinkPending] = useState(false);
  const [linkError, setLinkError] = useState(false);
  const target = place ? { ...place, coordinates: result?.destination ?? place.coordinates } : null;
  const externalUrl = target ? googleMapsNavigationUrl(target, displayedMode) : null;
  function startExternalNavigation() {
    if (!externalUrl || !running || linking.current) return;
    linking.current = true; setLinkPending(true); setLinkError(false);
    void Linking.openURL(externalUrl).catch(() => setLinkError(true)).finally(() => { linking.current = false; setLinkPending(false); });
  }
  function previewMode() {
    if (!place || !running || desiredMode === displayedMode || data?.status === 'pending') return;
    const next = createRoutePreviewIntent(client, target!, undefined, 'map', data?.intent.language, data?.intent.featuredDestinationId, desiredMode);
    router.setParams({ token: next });
  }
  const navigation = useWalkingNavigation({ coordinates: displayedMode === 'walking' ? coordinates : EMPTY_COORDINATES, destination: result?.destination ?? place?.coordinates,
    location, usable, running, now: preview.now });
  const navigationStatusKey = {
    preview: 'directions.navigationPreview',
    navigating: 'directions.navigationNavigating',
    uncertain: 'directions.navigationUncertainShort',
    'off-route': 'directions.navigationOffRouteShort',
    arrived: 'directions.navigationArrived',
  }[navigation.status];
  const insets = useSafeAreaInsets();
  const sheetPosition = useSharedValue(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [settledDockHeight, setSettledDockHeight] = useState(0);
  const [dockHeight, setDockHeight] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [primaryMeasurement, setPrimaryMeasurement] = useState<{ key: string; height: number } | null>(null);
  const { fontScale = 1 } = useWindowDimensions();
  // Retire native callbacks whenever the rendered compact content changes. Sensor
  // coordinates/timestamps and continuous distance counters are absent. Their
  // updates must retain the measured block; native onLayout still measures reflow.
  const primaryLayoutKey = JSON.stringify([viewportWidth, fontScale, i18n.resolvedLanguage,
    place?.name, !!place, desiredMode, displayedMode, linkError, !!externalUrl,
    configured, data?.status, data?.errorKey, preview.locationEnabled, preview.expired,
    preview.needsRetry, usable, location.status, location.errorCode,
    result?.route.distanceMeters, result?.route.durationSeconds, coordinates.length > 1,
    navigation.started, navigation.status, navigation.canStart]);
  const sheetGeometry = routeSheetGeometry(viewportHeight, headerHeight, insets.bottom, fontScale,
    primaryMeasurement?.key === primaryLayoutKey ? primaryMeasurement.height : undefined);
  const [accent, onAccent] = useThemeColor(['accent', 'accent-foreground']);
  function toMap() {
    // Curated Home-map selection is deferred; never forward catalog IDs to Google's selection path.
    if (place?.provider === 'curated') { router.dismissTo('/'); return; }
    if (place) setPlaceSelection(client, place);
    router.dismissTo(place ? { pathname: '/', params: { placeId: place.providerId } } : '/');
  }
  return <StyledSafeAreaView className="flex-1 bg-surface" edges={['left', 'right']}>
    <FocusedStatusBar style="dark" />
    <View testID="route-preview-scene" className="flex-1" onLayout={event => {
      const { width, height } = event.nativeEvent.layout;
      if (Number.isFinite(height) && height > 0) setViewportHeight(height);
      if (Number.isFinite(width) && width > 0) setViewportWidth(width);
    }}>
      {place && configured && <RoutePreviewMap place={place} origin={result?.origin} destination={result?.destination ?? place.coordinates} coordinates={coordinates}
        displayCoordinates={navigation.started ? navigation.remainingCoordinates : coordinates}
        currentPosition={usable ? location.position : null} dockHeight={dockHeight} settledDockHeight={settledDockHeight}
        headerHeight={headerHeight} position={sheetPosition} enabled={running} sceneHeight={viewportHeight} collapsedHeight={sheetGeometry.peek} />}
      <View testID="route-preview-header" className="absolute inset-x-0 top-0 px-4 pb-1" style={{ paddingTop: insets.top + 4 }} onLayout={event => setHeaderHeight(event.nativeEvent.layout.height)}>
        <View className="min-h-12 flex-row items-center gap-2 rounded-pill bg-surface pr-4 shadow-sm">
          <Button variant="ghost" className="size-12" isIconOnly accessibilityLabel={t('directions.back')} onPress={() => { if (router.canGoBack()) router.back(); else toMap(); }}><Ionicons name="arrow-back" size={22} color={accent} /></Button>
          <Text accessibilityRole="header" className="shrink font-sans text-card font-ui-semibold text-brand-strong">{t('directions.title')}</Text>
        </View>
      </View>
      <View testID="route-preview-dock" className="absolute inset-0" pointerEvents="box-none">
      <RoutePreviewSheet geometry={sheetGeometry} height={viewportHeight} headerHeight={headerHeight} bottomInset={insets.bottom} position={sheetPosition}
        onOccupation={setDockHeight} onSettledHeight={setSettledDockHeight}>
        {(expanded, toggle) => <>
          <RoutePreviewPrimary key={`${primaryLayoutKey}:${expanded}`} expanded={expanded} onHeight={measuredHeight => {
            // Remount on collapse to measure changes made while expanded.
            setPrimaryMeasurement(previous => previous?.key === primaryLayoutKey && previous.height === measuredHeight
              ? previous : { key: primaryLayoutKey, height: measuredHeight });
          }}>
          <View className="flex-row items-center justify-between gap-2">
            <Text accessibilityRole="header" accessibilityLabel={place?.name} numberOfLines={2} className="flex-1 font-sans text-section font-ui-bold text-brand-strong">{place?.name ?? t('directions.title')}</Text>
            <Button isIconOnly variant="ghost" className="size-12" accessibilityLabel={t(expanded ? 'directions.hideJourney' : 'directions.showJourney')} accessibilityState={{ expanded }} onPress={toggle}>
              <Ionicons name={expanded ? 'chevron-down-outline' : 'chevron-up-outline'} size={22} color={accent} />
            </Button>
          </View>
          {place && <View className="gap-2">
            <View className="flex-row flex-wrap gap-2">{(['walking', 'driving'] as const).map(mode => <Button key={mode} variant={desiredMode === mode ? 'primary' : 'outline'} className="h-auto min-h-12 shrink py-3" accessibilityLabel={t(`directions.${mode}`)} accessibilityState={{ selected: desiredMode === mode }} onPress={() => setDraftMode(mode)}><Ionicons name={mode === 'walking' ? 'walk-outline' : 'car-outline'} size={20} color={desiredMode === mode ? onAccent : accent} accessible={false} /><Button.Label className="shrink text-center">{t(`directions.${mode}`)}</Button.Label></Button>)}</View>
            <Text className="font-sans text-xs text-muted">{t('directions.displayedMode', { mode: t(`directions.${displayedMode}`) })}</Text>
          {result && coordinates.length > 1 && !navigation.started && <>
            <View className="flex-row items-start gap-2"><Ionicons name={displayedMode === 'walking' ? 'walk-outline' : 'car-outline'} size={24} color={accent} accessible={false} /><Text className="min-w-0 flex-1 font-sans text-title font-ui-bold text-brand-strong">{t('map.routeSummary', { meters: result.route.distanceMeters, minutes: Math.ceil(result.route.durationSeconds / 60) })}</Text></View>
            <Text className="font-sans text-xs text-muted">{t(displayedMode === 'walking' ? 'directions.estimated' : 'directions.estimatedDriving')}</Text>
          </>}
          {place && preview.locationEnabled && data?.status === 'waiting' && <Text accessibilityLiveRegion="polite" className="font-sans text-sm text-muted">{t('directions.waiting')}</Text>}
          {place && preview.locationEnabled && !usable && <View testID="route-location-banner" className="flex-row items-start gap-2 rounded-input bg-mint p-3"><Ionicons name="navigate-outline" size={20} color={accent} accessible={false} /><View className="min-w-0 flex-1 gap-2"><RoutePreviewLocationStatus location={location} />{location.status === 'ready' && <><Text className="font-sans text-sm text-muted">{t('directions.stale')}</Text><Button variant="outline" accessibilityLabel={t('location.retry')} onPress={location.retry}><Button.Label>{t('location.retry')}</Button.Label></Button></>}</View></View>}
          {data?.status === 'waiting' && preview.expired && <Text className="font-sans text-sm text-muted">{t('directions.unavailable')}</Text>}
          {data?.status === 'pending' && <StatusRow busy>{t(displayedMode === 'driving' ? 'directions.drivingLoading' : 'map.routeLoading')}</StatusRow>}
          {data?.errorKey && <Text accessibilityLiveRegion="polite" className="font-sans text-sm text-danger">{t(data.errorKey)}</Text>}
          {preview.needsRetry && <Button variant="outline" accessibilityLabel={t('directions.retry')} isDisabled={!running || !configured} onPress={preview.retry}><Button.Label>{t('directions.retry')}</Button.Label></Button>}
          {place && !configured && <Text className="font-sans text-sm text-muted">{t('map.missingKey')}</Text>}
          {place && !externalUrl && <Text className="font-sans text-sm text-muted">{t('directions.unavailable')}</Text>}
          {result && displayedMode === 'walking' && coordinates.length > 1 && !navigation.started && !navigation.canStart && <Text className="font-sans text-sm text-muted">{t('directions.navigationNeedsLocation')}</Text>}
            {desiredMode !== displayedMode && <Button className="h-auto min-h-12 py-3" accessibilityLabel={t('directions.previewMode')} isDisabled={!running || data?.status === 'pending'} onPress={previewMode}><Button.Label className="shrink text-center">{t('directions.previewMode')}</Button.Label></Button>}
            <Button className="h-auto min-h-12 py-3" accessibilityLabel={t('directions.startNavigation')} isDisabled={!externalUrl || !running || linkPending} accessibilityState={{busy: linkPending}} onPress={startExternalNavigation}><Ionicons name="navigate-outline" size={22} color={onAccent} accessible={false} /><Button.Label className="shrink text-center">{t('directions.startNavigation')}</Button.Label></Button>
            {linkError && <Text accessibilityLiveRegion="polite" className="font-sans text-sm text-danger">{t('directions.mapsFailed')}</Text>}
          </View>}
          {result && displayedMode === 'walking' && coordinates.length > 1 && !navigation.started && navigation.canStart && <Button variant="outline" className="min-h-12" accessibilityLabel={t('directions.followWalk')} onPress={navigation.start}><Button.Label>{t('directions.followWalk')}</Button.Label></Button>}
          {navigation.started && <View className="gap-2 rounded-card bg-surface-secondary p-3">
            <Text accessibilityLiveRegion="polite" className="font-sans text-sm font-ui-semibold text-foreground">{t(navigationStatusKey)}</Text>
            <Text className="font-sans text-sm text-foreground">{t('directions.remaining', { meters: Math.max(0, Math.round(navigation.remainingMeters)) })}</Text>
            {navigation.status === 'arrived'
              ? <Button variant="outline" accessibilityLabel={t('directions.returnToPreview')} onPress={navigation.stop}><Button.Label>{t('directions.returnToPreview')}</Button.Label></Button>
              : <Button variant="outline" accessibilityLabel={t('directions.stopNavigation')} onPress={navigation.stop}><Button.Label>{t('directions.stopNavigation')}</Button.Label></Button>}
          </View>}
          </RoutePreviewPrimary>
          <EntranceArrivalGuidance destination={featured} language={language} arrival={entranceArrival} />
          {__DEV__ && isViroSpikeEnabled() && running && featured && <ArrivalFieldPanel destinationId={featured.id}
            read={arSource.fieldEvidence} contentReady={contentReady} entrance={entranceArrival.snapshot} />}
          {__DEV__ && isViroSpikeEnabled() && running && featured && <ArrivalUnlockPreview key={featured.id}
            destinationTitle={destinationName(featured, language)} language={language} />}
          {featured && <ArrivalInvitation state={arrivalState} chapterCount={chapterCount} contentReady={contentReady} draft={draftAr} keepInline={onsite} onLaunch={admission ? launchAr : undefined} onDismiss={preview.arrival.dismiss} />}
          {featured && admission && isViroSpikeEnabled() && (contentReady || featured.id === 'pilot-aclc') && <Button variant="outline" accessibilityLabel={t('arrival.simulate')} onPress={() => void simulateArrival()}><Button.Label>{t('arrival.simulate')}</Button.Label></Button>}
          {!place && <Text className="font-sans text-base text-muted">{t('directions.unavailable')}</Text>}
          {expanded && place && <View className="gap-4 border-t border-outline pt-4">
            <Text accessibilityRole="header" className="font-sans text-card font-ui-semibold text-brand-strong">{t('directions.journey')}</Text>
            <View className="flex-row items-start gap-3">
              <Ionicons name="radio-button-on-outline" size={20} color={accent} />
              <View className="min-w-0 flex-1 gap-1"><Text className="font-sans text-sm font-ui-semibold text-foreground">{t('directions.origin')}</Text>
                <Text className="font-sans text-sm text-muted">{t('directions.originDescription')}</Text></View>
            </View>
            <View className="flex-row items-start gap-3">
              <Ionicons name="location-outline" size={20} color={accent} />
              <View className="min-w-0 flex-1 gap-1"><Text className="font-sans text-xs text-muted">{t('directions.destination')}</Text>
                <Text className="font-sans text-base font-ui-semibold text-foreground">{place.name}</Text>
                {place.address && <Text className="font-sans text-sm text-muted">{place.address}</Text>}</View>
            </View>
          </View>}
          {expanded && result && <View className="gap-3 border-t border-outline pt-4">
            <Text accessibilityRole="header" className="font-sans text-card font-ui-semibold text-brand-strong">{t('directions.information')}</Text>
            <Text className="font-sans text-sm text-muted">{t('directions.snapshot')}</Text>
            {result.route.warnings.map((warning, index) => <View key={index} className="flex-row items-start gap-2"><Ionicons name="warning-outline" size={20} color={accent} /><Text className="min-w-0 flex-1 font-sans text-sm text-foreground">{warning}</Text></View>)}
            <Text className="font-sans text-sm text-muted">{t(displayedMode === 'walking' ? 'map.walkingCaution' : 'directions.drivingCaution')}</Text>
          </View>}
          {expanded && navigation.started && <View className="gap-2 border-t border-outline pt-4">
            <Text accessibilityRole="header" className="font-sans text-card font-ui-semibold text-brand-strong">{t('directions.navigationInformation')}</Text>
            {navigation.status === 'uncertain' && <Text className="font-sans text-sm text-muted">{t('directions.navigationUncertainDetail')}</Text>}
            {navigation.status === 'off-route' && <Text className="font-sans text-sm text-muted">{t('directions.navigationOffRouteDetail')}</Text>}
            {navigation.status === 'arrived' && <Text className="font-sans text-sm text-muted">{t('directions.navigationArrival')}</Text>}
            <Text className="font-sans text-sm text-muted">{t('directions.noAutomaticReroute')}</Text>
          </View>}
          {place && <ProviderAttributions places={[place]} />}
          {expanded && <View className="flex-row flex-wrap gap-2 border-t border-outline pt-4">
            <Button variant="outline" className="h-auto min-h-12 min-w-36 grow shrink py-3" accessibilityLabel={t('directions.map')} onPress={toMap}><Ionicons name="map-outline" size={22} color={accent} /><Button.Label className="shrink text-center">{t('directions.map')}</Button.Label></Button>
            {place?.provider === 'curated' && <Button variant="ghost" className="h-auto min-h-12 min-w-36 grow shrink py-3" accessibilityLabel={t('directions.details')} onPress={() => {
              if (place.provider === 'curated') {
                const destinationId = destinationIdForRoutePlace(place);
                router.dismissTo(destinationId ? { pathname: '/destinations/[destinationId]', params: { destinationId } } : '/destinations');
                return;
              }

            }}><Button.Label className="shrink text-center">{t('directions.details')}</Button.Label></Button>}
          </View>}
        </>}
      </RoutePreviewSheet>
      </View>
      {featured && onsite && <ArrivalUnlock eligible={running && contentReady && arrivalState?.eligible === true}
        destinationTitle={destinationName(featured, language)} language={language} claimUnlock={arSource.claimUnlock} onLaunch={launchAr} />}
    </View>
  </StyledSafeAreaView>;
}
