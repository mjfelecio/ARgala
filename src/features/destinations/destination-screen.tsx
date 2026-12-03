import { useJournal } from '@/features/journal/context';
import { useAuth } from '@/features/auth/provider';
import { featuredBookmarkAliases } from '@/features/journal/bookmark-aliases';
import { displayGooglePlaceId } from './google-place-associations';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useThemeColor } from 'heroui-native/hooks';
import { useDestinationLookup } from '@/features/destination-content/context';
import { approvedArContent } from './ar-content';
import { router, useIsFocused, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';
import { useTranslation } from 'react-i18next';
import { Button } from 'heroui-native/button';
import { useSettings } from '@/features/settings/provider';
import { useAppActive } from '@/lib/use-app-active';
import { createRoutePreviewIntent } from '@/features/directions/route-preview-intent';
import { destinationName, getDestination } from './catalog';
import { VisitorGuide } from './visitor-guide';
import { DaytimeGallery } from './daytime-gallery';
import { DestinationHistory } from './destination-history';
import { NearbyEstablishments } from './nearby-establishments';
import { destinationToRoutePlace } from './routing';
import { setFeaturedSelection } from './map-selection';
import { DestinationReminderAction } from '@/features/arrival-reminders/components';
import { SavePlaceAction, JournalFeedback } from '@/features/journal/actions';
import { useOpenProviderLink } from '@/features/map/attributions';
import { googleMapsPlaceUrl } from '@/features/places/maps-url';

const StyledSafeAreaView = withUniwind(SafeAreaView);
export default function DestinationScreen() {
  const { destinationId } = useLocalSearchParams();
  const { session } = useAuth();
  const { width, fontScale } = useWindowDimensions();
  const { t } = useTranslation();
  const { language } = useSettings();
  const [accent, onAccent] = useThemeColor(['accent', 'accent-foreground']);
  const client = useQueryClient();
  const journal = useJournal();
  const openProviderLink = useOpenProviderLink();
  const active = useAppActive(); const focused = useIsFocused();
  const navigating = useRef(false);
  const catalogId = destinationId === 'pilot-aclc' ? 'D10' : destinationId;
  const destination = getDestination(catalogId);
  const lookupContent = useDestinationLookup();
  const storyDestination = lookupContent(catalogId);
  useEffect(() => { if (focused) navigating.current = false; }, [focused, destination?.id]);
  const routePlace = destination ? destinationToRoutePlace(destination, language) : null;
  const stackGuestActions = !session && width < 320 * Math.max(1, fontScale);
  const directionsLabel = t(session ? 'placeDetails.directions' : 'service.signInDirections');
  const mappedDestination = destination?.center && destination.centerApprovalReference ? destination : null;
  const summary = destination?.copy?.[language]?.overview ?? destination?.copy?.en?.overview;
  function directions() {
    if (!routePlace || !active || !focused || navigating.current) return;
    navigating.current = true;
    if (!session) { router.push('/sign-in'); return; }
    const token = createRoutePreviewIntent(client, routePlace, undefined, 'details', language, destination?.id);
    router.push({ pathname: '/directions', params: { token } });
  }
  function viewOnExplore() {
    if (!mappedDestination || !active || !focused || navigating.current) return;
    navigating.current = true;
    setFeaturedSelection(client, mappedDestination.id);
    router.dismissTo({ pathname: '/', params: { featuredDestinationId: mappedDestination.id } });
  }
  return <StyledSafeAreaView className="flex-1 bg-page" edges={['top', 'bottom', 'left', 'right']}>
    <View className="flex-row items-center gap-3 px-4 py-3">
      <Button isIconOnly variant="ghost" accessibilityLabel={t('placeDetails.back')} onPress={() => { if (router.canGoBack()) router.back(); else router.navigate('/destinations'); }}><Ionicons name="arrow-back" size={24} color={accent} accessible={false} /></Button>
      <Text accessibilityRole="header" className="shrink font-sans text-section font-ui-semibold text-brand-strong">{t('destinations.title')}</Text>
    </View>
    <ScrollView contentContainerClassName="gap-5 px-4 pb-8">
      {destination ? <>
        <View className="gap-3">
          <Text selectable accessibilityRole="header" className="font-sans text-hero font-ui-bold text-brand-strong">{destinationName(destination, language)}</Text>
          <Text className="font-sans text-base text-brand-strong">{summary?.value ?? t('arrival.teaser')}</Text>
        </View>
        <DaytimeGallery key={`gallery:${destination.id}`} media={destination.media ?? []} />
        <View className="gap-3">
          <Button className="w-full" accessibilityLabel={t('destinationCleanup.openMaps')} onPress={() => openProviderLink(googleMapsPlaceUrl({ providerId: displayGooglePlaceId(destination.id), name: destinationName(destination, language), coordinates: destination.center }))}>
            <Ionicons name="open-outline" size={22} color={onAccent} accessible={false} /><Button.Label>{t('destinationCleanup.openMaps')}</Button.Label>
          </Button>
          {mappedDestination && <Button variant="secondary" className="h-auto min-h-12 py-3" isDisabled={!active || !focused}
            accessibilityLabel={t('destinationCleanup.viewOnExplore')} onPress={viewOnExplore}>
            <Ionicons name="map-outline" size={22} color={accent} accessible={false} />
            <Button.Label className="shrink">{t('destinationCleanup.viewOnExplore')}</Button.Label>
          </Button>}
          <View className={stackGuestActions ? 'gap-3' : 'flex-row flex-wrap gap-3'}>
            <Button variant="secondary" className={`h-auto min-h-12 py-3 ${stackGuestActions ? 'w-full' : 'min-w-40 flex-1'}`}
              isDisabled={!routePlace || !active || !focused} accessibilityLabel={directionsLabel} onPress={directions}>
              <Ionicons name="navigate-outline" size={22} color={accent} accessible={false} />
              <Button.Label className="shrink text-center">{session ? directionsLabel : t('auth.signIn')}</Button.Label>
            </Button>
            <SavePlaceAction reference={{ kind: 'featured', id: destination.id }} aliases={featuredBookmarkAliases(destination.id, journal?.state.bookmarks ?? [])}
              className={stackGuestActions ? 'h-auto min-h-12 w-full py-3' : 'min-w-32 flex-1'} />
          </View>
          {!routePlace && <Text className="font-sans text-sm text-muted">{t('destinations.entranceMissing')}</Text>}
          <JournalFeedback />
        </View>
        <View testID="destination-information" className="gap-4">
          {destination.visitorGuide ? <VisitorGuide destination={destination} /> : <><View className="flex-row flex-wrap gap-3">
            <View className="min-w-40 flex-1 gap-2 rounded-card bg-surface p-4">
              <Ionicons name="book-outline" size={28} color={accent} accessible={false} />
              <Text accessibilityRole="header" className="font-sans text-card font-ui-bold text-brand-strong">{t('destinations.storiesHeading')}</Text>
              <Text className="font-sans text-sm text-muted">{t(approvedArContent(storyDestination, language).length ? 'destinations.storiesOnSite' : 'destinations.storiesPending')}</Text>
            </View>
            <View className="min-w-40 flex-1 gap-2 rounded-card bg-surface p-4">
              <Ionicons name="location-outline" size={28} color={accent} accessible={false} />
              <Text accessibilityRole="header" className="font-sans text-card font-ui-bold text-brand-strong">{t('destinations.visitForAr')}</Text>
              <Text className="font-sans text-sm text-muted">{t('destinations.arrivalRequired')}</Text>
            </View>
          </View>
          <View className="flex-row items-start gap-3 rounded-card bg-mint p-4">
            <Ionicons name="information-circle-outline" size={24} color={accent} accessible={false} /><Text className="min-w-0 flex-1 font-sans text-sm text-brand-strong">{t('destinations.contentPending')}</Text>
          </View></>}
        </View>
        <DestinationHistory key={destination.id} destinationId={destination.id} />
        <DestinationReminderAction destination={destination} />
        <NearbyEstablishments key={`nearby:${destination.id}`} destination={destination} />
      </> : <Text className="font-sans text-base text-muted">{t('destinations.unavailable')}</Text>}
    </ScrollView>
  </StyledSafeAreaView>;
}
