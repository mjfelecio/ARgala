import { useEffect, useLayoutEffect, useRef } from 'react';
import { BackHandler, Image, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button } from 'heroui-native/button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';
import { distanceMeters } from '@/features/location/geo';
import { ProviderAttributions, useOpenProviderLink } from '@/features/map/attributions';
import { googleMapsPlaceUrl } from '@/features/places/maps-url';
import type { Place } from '@/features/places/service';
import { edgeErrorMessageKey } from '@/lib/edge-error';
import { LocationStatus } from '@/features/location/status';
import { FocusedStatusBar } from '@/features/navigation/focused-status-bar';
import googleMapsAttribution from '../../../assets/attribution/google-maps.png';
import type { NearbyHeadingStatus } from './nearby-mode';
import type { NearbyMode } from './use-nearby-mode';

const guidanceClass = 'text-center font-sans text-sm text-white';
const StyledSafeAreaView = withUniwind(SafeAreaView);
const headingMessage = { weak: 'arNearby.headingWeak', unavailable: 'arNearby.headingUnavailable', 'no-reading': 'arNearby.headingNoReading' } as const;

export function NearbyControls({ signedIn, nearby, heading, trackingLost, disabled, resultsEnabled, onShowResults }: {
  signedIn: boolean; nearby: NearbyMode; heading: NearbyHeadingStatus; trackingLost: boolean; disabled: boolean;
  resultsEnabled: boolean; onShowResults(): void;
}) {
  const { t } = useTranslation();
  const { location, position, search, state, result } = nearby;
  const count = result?.places.length ?? 0;
  const action = result || state.expired ? 'arNearby.rescan' : 'arNearby.scan';
  const resultsLabel = t('arNearby.results', { count });
  let message: string | null = null;
  if (trackingLost) message = 'arNearby.trackingLost';
  else if (count && (!nearby.cards.length || heading !== 'ready')) message = heading === 'ready' ? 'arNearby.headingWeak' : headingMessage[heading];
  else if (result && !count) message = 'arNearby.empty';
  else if (!result && state.expired) message = 'arNearby.expired';
  else if (!position && location.status === 'ready') message = result ? 'arNearby.rescanNeedsLocation' : 'arNearby.waitingLocation';
  else if (!result && position) message = 'arNearby.firstScan';
  return <View className="shrink items-center gap-2">
    {!signedIn ? <>
      <Text className={guidanceClass}>{t('arNearby.signInHint')}</Text>
      <Button variant="secondary" className="h-auto min-h-12 py-3" accessibilityLabel={t('journal.signIn')} isDisabled={disabled} onPress={() => router.push('/sign-in')}>
        <Button.Label className="shrink text-center">{t('auth.signIn')}</Button.Label>
      </Button>
    </> : <>
      {!position && <LocationStatus location={location}
        renderMessage={(message, busy) => <Text accessibilityLiveRegion={busy ? 'none' : 'polite'} className={guidanceClass}>{message}</Text>}
        renderRetry={onPress => <Button variant="secondary" isDisabled={disabled} onPress={onPress}><Button.Label>{t(location.status === 'denied' && location.canAskAgain ? 'arNearby.enableLocation' : 'location.retry')}</Button.Label></Button>}
        renderSettingsAction={onPress => <Button variant="secondary" isDisabled={disabled} onPress={onPress}><Button.Label>{t('common.openSettings')}</Button.Label></Button>} />}
      {state.busy ? <Text accessibilityLiveRegion="polite" className={guidanceClass}>{t('arNearby.scanning')}</Text>
        : state.error ? <Text accessibilityRole="alert" className={guidanceClass}>{t(edgeErrorMessageKey(state.error))}</Text>
          : message && <Text accessibilityLiveRegion="polite" className={guidanceClass}>{t(message)}</Text>}
      <View className="flex-row flex-wrap items-center justify-center gap-2">
        {!!count && <Button className="h-auto min-h-12 py-3" accessibilityLabel={resultsLabel} isDisabled={!resultsEnabled} onPress={onShowResults}>
          <Button.Label className="shrink text-center">{resultsLabel}</Button.Label>
        </Button>}
        <Button variant="secondary" className="h-auto min-h-12 py-3" accessibilityLabel={t(action)} isDisabled={disabled || !position || state.busy}
          accessibilityState={{ busy: state.busy }} onPress={search}><Button.Label className="shrink text-center">{t(action)}</Button.Label></Button>
      </View>
    </>}
  </View>;
}

export function NearbyResults({ nearby, interactive, onClose }: {
  nearby: NearbyMode; interactive: boolean; onClose(): void;
}) {
  const { t } = useTranslation();
  const openLink = useOpenProviderLink();
  const { result, isResultCurrent } = nearby;
  const resultsInteractive = useRef(false);
  useLayoutEffect(() => {
    resultsInteractive.current = interactive;
    return () => { resultsInteractive.current = false; };
  }, [interactive]);
  const places = result?.places ?? [];
  const rows = result ? result.places.map(place => ({ place, meters: distanceMeters(result.origin, place.coordinates) }))
    .sort((a, b) => a.meters - b.meters) : [];
  useEffect(() => {
    if (!interactive) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [interactive, onClose]);

  const mapsAction = (place: Place) => <Button variant="outline" className="h-auto min-h-12 min-w-12 shrink-0 px-3 py-2 self-start"
    accessibilityLabel={t('arNearby.openPlaceInMaps', { name: place.name })} isDisabled={!interactive}
    onPress={() => { if (resultsInteractive.current && result && isResultCurrent(result)) openLink(googleMapsPlaceUrl(place)); }}>
    <Button.Label className="font-ui-semibold">{t('arNearby.maps')}</Button.Label>
  </Button>;
  const distanceText = (meters: number) => t('arNearby.approximateDistance', { meters: Math.round(meters) });

  return <StyledSafeAreaView testID="ar-nearby-results-screen" className="flex-1 bg-page" edges={['top', 'bottom', 'left', 'right']}>
    <FocusedStatusBar style="dark" />
    <ScrollView testID="ar-nearby-results-scroll" className="min-h-0 flex-1" contentContainerClassName="pb-4">
      <View className="gap-2 border-b border-outline px-4 py-4">
        <Text accessibilityRole="header" className="font-sans text-section font-ui-bold text-brand-strong">{t('arNearby.resultsTitle')}</Text>
        {result && <Text className="font-sans text-sm text-muted">{t('arNearby.resultCount', { count: places.length })}</Text>}
        {!!places.length && <Text className="font-sans text-sm text-muted">{t('arNearby.scanDistances')}</Text>}
      </View>
      {result ? <>
        {rows.map(({ place, meters }) =>
          <View key={place.providerId} className="mx-4 flex-row items-center gap-2 border-b border-outline py-2">
            <View className="min-h-12 min-w-0 flex-1 justify-center gap-1 px-1 py-2">
              <Text className="font-sans text-base font-ui-bold text-brand-strong">{place.name}</Text>
              <Text className="font-sans text-sm text-muted">{distanceText(meters)}</Text>
            </View>
            <View className="self-center">{mapsAction(place)}</View>
          </View>)}
        <View className="mx-4 mt-3 gap-1 py-1">
          <Image source={googleMapsAttribution} accessibilityLabel="Google Maps" style={{ height: 18, width: 98 }} resizeMode="contain" />
          <ProviderAttributions places={places} />
        </View>
      </> : <Text accessibilityLiveRegion="polite" className="px-4 py-4 font-sans text-base text-muted">{t('arNearby.resultsExpired')}</Text>}
    </ScrollView>
    <View testID="ar-nearby-results-footer" className="shrink-0 border-t border-outline bg-page px-4 py-3">
      <Button className="h-auto min-h-12 w-full py-3" accessibilityLabel={t('arNearby.returnToAr')} onPress={onClose}>
        <Button.Label className="shrink text-center">{t('arNearby.returnToAr')}</Button.Label>
      </Button>
    </View>
  </StyledSafeAreaView>;
}
