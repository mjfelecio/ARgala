import { useEffect, useRef } from 'react';
import { Image, Text, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { useTranslation } from 'react-i18next';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useIsFocused } from 'expo-router';
import { Button } from 'heroui-native/button';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useThemeColor } from 'heroui-native/hooks';
import { SearchFeedback } from '@/features/places/search-feedback';
import { AR, DISCOVERY } from '@/config/limits';
import { distanceMeters, isCoordinate } from '@/features/location/geo';
import { ProviderAttributions } from '@/features/map/attributions';
import { openGooglePlaceOnMap } from '@/features/places/map-navigation';
import { useJournal } from '@/features/journal/context';
import { useAuth } from '@/features/auth/provider';
import type { Place } from '@/features/places/service';
import { useSettings } from '@/features/settings/provider';
import { edgeErrorMessageKey } from '@/lib/edge-error';
import { useAppActive } from '@/lib/use-app-active';
import googleMapsAttribution from '../../../assets/attribution/google-maps.png';
import type { Destination } from './catalog';
import { searchDestinationNearby, withinDestinationRadius } from './nearby';

const StyledImage = withUniwind(Image);
export function NearbyEstablishments({ destination }: { destination: Destination }) {
  const { session } = useAuth();
  const { t } = useTranslation();
  const { language } = useSettings();
  const accent = useThemeColor('accent');
  const client = useQueryClient();
  const journal = useJournal();
  const active = useAppActive(); const focused = useIsFocused();
  const navigating = useRef(false);
  useEffect(() => { if (focused) navigating.current = false; }, [focused]);
  const center = isCoordinate(destination.center) && destination.centerApprovalReference?.trim() ? destination.center : null;
  const options = { queryKey: ['destination-nearby', destination.id, center, language],
    queryFn: () => searchDestinationNearby(center, language), gcTime: AR.nearbyReuseMs, staleTime: 0, retry: false,
    // An offline tap must fail now, not queue paid work for a later reconnect.
    networkMode: 'always' as const };
  const nearby = useQuery({ ...options, enabled: false });
  const places = (nearby.data ?? []).filter(item => withinDestinationRadius(center, item.coordinates));
  const actionLabel = t(nearby.error && !nearby.isFetching ? 'common.retry' : 'destinations.exploreNearby');
  function search() {
    if (!session || !center || !active || !focused || nearby.isFetching) return;
    void client.fetchQuery(options).catch(() => {});
  }
  function select(place: Place) {
    if (!session || !active || !focused || navigating.current) return;
    navigating.current = true;
    openGooglePlaceOnMap(client, { providerId: place.providerId, name: place.name, coordinates: place.coordinates, place, language, updatedAt: nearby.dataUpdatedAt, principalId: journal?.principalId ?? 'guest' });
  }
  return <View className="gap-4 rounded-card bg-surface p-5">
    <View className="flex-row items-center gap-3">
      <View className="size-12 items-center justify-center rounded-pill bg-mint" accessible={false}><Ionicons name="location-outline" size={24} color={accent} accessible={false}/></View>
      <Text accessibilityRole="header" className="min-w-0 flex-1 font-sans text-section font-ui-semibold text-brand-strong">{t('destinations.nearbyTitle')}</Text>
    </View>
    <Text className="font-sans text-sm text-muted">{t('destinations.nearbyRadius')}</Text>
    {!center && <Text className="font-sans text-sm text-muted">{t(destination.center ? 'destinations.centerInvalid' : 'destinations.centerMissing')}</Text>}
    {!session ? <Button variant="outline" className="h-auto min-h-12 py-3" accessibilityLabel={t('service.signInNearby')} isDisabled={!center || !active || !focused}
      onPress={() => { if (active && focused) router.push('/sign-in'); }}><Button.Label className="shrink text-center">{t('auth.signIn')}</Button.Label></Button> : <>
    <Button variant="outline" className="h-auto min-h-12 py-3" accessibilityLabel={actionLabel} isDisabled={!center || !active || !focused || nearby.isFetching}
      accessibilityState={{ busy: nearby.isFetching }} onPress={search}><Ionicons name="search-outline" size={20} color={accent} accessible={false}/><Button.Label className="shrink text-center">{actionLabel}</Button.Label></Button>
    {nearby.isFetching ? <SearchFeedback state="loading" title={t('map.searching')} />
      : nearby.error && <SearchFeedback state="failed" title={t('search.failedTitle')} description={t(edgeErrorMessageKey(nearby.error))} />}
    {center && !nearby.data && !nearby.error && !nearby.isFetching && <Text className="font-sans text-sm text-muted">{t('destinations.nearbyUnsearched')}</Text>}
    {nearby.data && !nearby.isFetching && !nearby.error && <>
      {places.length === 0 && <SearchFeedback state="empty" title={t('map.empty')} description={t('destinations.nearbyEmpty')} />}
      {places.map(place => <Button key={place.id} variant="ghost" className="h-auto min-h-16! justify-start gap-3 rounded-input! border border-outline p-4" accessibilityLabel={place.name} onPress={() => select(place)}>
        <Ionicons name="location-outline" size={22} color={accent} accessible={false}/>
        <View className="min-w-0 flex-1 gap-1">
          <Text className="font-sans text-card font-ui-semibold text-brand-strong">{place.name}</Text>
          <Text className="font-sans text-sm text-muted">{t('destinations.fromDestination', { meters: Math.round(distanceMeters(center!, place.coordinates)) })}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={accent} accessible={false}/>
      </Button>)}
      <StyledImage source={googleMapsAttribution} accessibilityLabel="Google Maps" className="h-[18px] w-[98px]" resizeMode="contain" />
      <ProviderAttributions places={nearby.data} />
      <Text className="font-sans text-sm text-muted">{t('destinations.nearbyLimit', { count: DISCOVERY.maxResults })}</Text>
    </>}
    </>}
  </View>;
}
