import { BrandLogo } from '@/ui/brand-logo';
import { ScrollView, View, type LayoutChangeEvent } from 'react-native';
import { useTranslation } from 'react-i18next';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from 'heroui-native/button';
import { Input } from 'heroui-native/input';
import { TextField } from 'heroui-native/text-field';
import type { SearchCategory } from '../../../supabase/functions/_shared/contracts';
import { Spinner } from 'heroui-native/spinner';
import { useThemeColor } from 'heroui-native/hooks';

export type HomeMapControlsProps = {
  onSearchNearby(): void; onOpenAr?(): void; onOpenDestinations(): void; onOpenSavedPlaces?(): void; onSignIn?(): void;
  query?: string; onQueryChange?(query: string): void; category?: SearchCategory; onCategoryChange?(category: SearchCategory): void;
  onSearchArea?(): void; canSearchArea?: boolean; areaRadiusMeters?: number;
  canSearch: boolean; searching: boolean; onLayout?(event: LayoutChangeEvent): void;
};
export function HomeMapControls({ onSearchNearby, onOpenDestinations, onOpenSavedPlaces, onSignIn, canSearch, searching, onLayout, query, onQueryChange, category = 'all', onCategoryChange, onSearchArea, canSearchArea, areaRadiusMeters }: HomeMapControlsProps) {
  const { t } = useTranslation();
  const [ink, accent, onAccent] = useThemeColor(['default-foreground', 'accent', 'accent-foreground']);
  const searchDisabled = !canSearch || searching;
  const searchLabel = t(query?.trim() ? 'search.submit' : 'map.search');
  const submitSearch = () => { if (!searchDisabled) onSearchNearby(); };
  const savedPlaces = onOpenSavedPlaces && <Button size="sm" variant="secondary" hitSlop={{top:6,bottom:6}}
    className="h-auto min-h-9! rounded-pill border border-brand-strong/25 bg-surface! px-3 py-1! shadow-sm"
    accessibilityLabel={t('journal.savedTitle')} onPress={onOpenSavedPlaces}>
    <Ionicons name="bookmark-outline" size={17} color={ink} accessible={false} />
    <Button.Label>{t('exploreCleanup.savedShort')}</Button.Label>
  </Button>;

  return <View testID="home-map-controls" className="gap-2 px-4 pb-2 pt-3" onLayout={onLayout} pointerEvents="box-none">
    <View className="min-h-12 flex-row items-center gap-1 rounded-pill bg-surface px-2 shadow-sm">
      <View className="ml-2 size-8 items-center justify-center rounded-xl" accessible={false} pointerEvents="none">
        <BrandLogo variant="mark" width={32} decorative />
      </View>
      {onSignIn ? <Button variant="ghost" className="h-auto min-h-12 min-w-0 flex-1 rounded-pill py-2"
        accessibilityLabel={t('service.signInSearch')} onPress={onSignIn}>
        <Button.Label className="shrink text-center">{t('service.signInSearch')}</Button.Label>
      </Button> : <>
      {onQueryChange && <TextField className="min-w-0 flex-1">
        <Input value={query ?? ''} onChangeText={onQueryChange} maxLength={256} returnKeyType="search" onSubmitEditing={submitSearch}
          accessibilityLabel={t('search.query')} placeholder={t('search.placeholder')} variant="secondary"
          className="min-h-12 rounded-pill bg-transparent py-2 pl-2 pr-3 font-sans android:focus:border-transparent" />
      </TextField>}
      <Button variant="ghost" isIconOnly={!!onQueryChange} className={onQueryChange ? 'min-h-12 min-w-12 rounded-pill' : 'h-auto min-h-12 flex-1 rounded-pill py-2'}
        accessibilityLabel={searchLabel} isDisabled={searchDisabled} accessibilityState={{ disabled: searchDisabled, busy: searching }} onPress={submitSearch}>
        {!onQueryChange && <Button.Label className="flex-1 font-ui-medium">{searchLabel}</Button.Label>}
        {searching ? <Spinner size="sm" color={accent} /> : <Ionicons name="search-outline" size={22} color={ink} accessible={false} />}
      </Button>
      </>}
    </View>
    {/* Slim 36dp surfaces retain 48dp touch bounds inside their rail. */}
    <View className="min-h-12 flex-row items-center gap-2">
      <Button size="sm" variant="secondary" hitSlop={{top:6,bottom:6}} className="h-auto min-h-9! shrink-0 rounded-pill border border-brand-strong/25 bg-surface! px-3 py-1! shadow-sm" accessibilityLabel={t('destinations.title')} onPress={onOpenDestinations}>
        <Ionicons name="library-outline" size={18} color={ink} accessible={false} /><Button.Label>{t('destinations.shortTitle')}</Button.Label>
      </Button>
      {!onSignIn && onCategoryChange ? <ScrollView className="min-w-0 flex-1" horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="min-h-12 items-center gap-2 py-1.5" keyboardShouldPersistTaps="handled">
        {(['all', 'attractions', 'restaurants', 'hotels', 'shopping'] as const).map(value => <Button key={value} size="sm" variant={category === value ? 'primary' : 'secondary'}
          hitSlop={{top:6,bottom:6}} className={`h-auto min-h-9! rounded-pill border px-3 py-1! ${category === value ? 'border-transparent' : 'border-brand-strong/25 bg-surface! shadow-sm'}`} accessibilityLabel={t(`search.categories.${value}`)} accessibilityState={{ selected: category === value }} onPress={() => onCategoryChange(value)}>
          <Ionicons name={({ all: 'apps-outline', attractions: 'camera-outline', restaurants: 'restaurant-outline', hotels: 'bed-outline', shopping: 'bag-handle-outline' } as const)[value]} size={17} color={category === value ? onAccent : ink} accessible={false} />
          <Button.Label>{t(`search.categories.${value}`)}</Button.Label>
        </Button>)}
        {savedPlaces}
      </ScrollView> : savedPlaces}
    </View>
    {!onSignIn && onSearchArea && <View className="-mt-2 min-h-12 items-center justify-center self-center" pointerEvents="box-none"><Button size="sm" variant="primary" hitSlop={{top:6,bottom:6}} className="h-auto min-h-9! rounded-pill px-4 py-1!"
      accessibilityLabel={t('search.thisArea')} accessibilityHint={areaRadiusMeters ? t('search.areaExtent', { meters: Math.round(areaRadiusMeters) }) : undefined}
      isDisabled={!canSearchArea || searching} onPress={onSearchArea}>
      <Button.Label>{t('search.thisArea')}</Button.Label>
    </Button></View>}
  </View>;
}
