import { router } from 'expo-router';
import { Button } from 'heroui-native/button';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { DestinationPhotoCard } from '@/features/destinations/destination-photo-card';
import { FocusedStatusBar } from '@/features/navigation/focused-status-bar';
import type { DestinationMedia } from '@/features/destinations/catalog';
import { withUniwind } from 'uniwind';
import { formatImageSource } from './image-source';

const SafeOverlay = withUniwind(SafeAreaView);
export function ArUtilityChrome({ children, actions, underHeader, bottom, viewportHeight, titleKey = 'destinationAr.title', title, onReturn, onExit, cover, appearance = 'camera' }: { appearance?: 'page' | 'camera'; children: React.ReactNode; cover?: DestinationMedia; actions?: React.ReactNode; underHeader?: React.ReactNode; bottom?: React.ReactNode; viewportHeight?: number; titleKey?: string; title?: string; onReturn?(): void; onExit?(): void }) {
  const { t } = useTranslation();
  const leave = () => { onExit?.(); if (onReturn) { onReturn(); return; } if (router.canGoBack()) router.back(); else router.navigate('/profile'); };
  const [bottomHeight, setBottomHeight] = useState(0);
  const bottomMaxHeight = viewportHeight && viewportHeight > 0 ? viewportHeight * 0.4 : undefined;
  const bottomOccupation = Math.min(bottomHeight, bottomMaxHeight ?? bottomHeight);
  const maxHeight = viewportHeight && viewportHeight > 0 ? Math.max(0, viewportHeight - (bottom ? bottomOccupation : 0)) : undefined;
  if (appearance === 'page') return <ArPreparationPage title={title ?? t(titleKey)} cover={cover} onBack={leave}>{children}</ArPreparationPage>;
  // Keep overlay hit bounds at visible controls, leaving the measured native
  // scene reachable below them. box-none alone is not a physical touch test.
  return <><SafeOverlay testID="ar-top-utilities" style={{ maxHeight }} className="absolute left-0 right-0 top-0" edges={['top', 'left', 'right']} pointerEvents="box-none">
    <View className="mx-4 mt-2 shrink-0 flex-row items-center gap-2 rounded-card bg-ar-panel p-2">
      <Button variant="secondary" className="min-h-12" accessibilityLabel={t('destinationAr.exit')} onPress={leave}>
        <Button.Label>{t('destinationStories.exit')}</Button.Label>
      </Button>
      <Text accessibilityRole="header" accessibilityLabel={title ?? t(titleKey)} numberOfLines={2} className="grow shrink font-sans text-card font-ui-semibold text-white">{title ?? t(titleKey)}</Text>
      {actions}
    </View>
    {underHeader}
    <ScrollView testID="ar-utility-body" className="mt-3 grow-0 shrink" contentContainerClassName="gap-3 px-4" pointerEvents="box-none">{children}</ScrollView>
  </SafeOverlay>
    {bottom && <SafeOverlay testID="ar-bottom-utilities" style={{ maxHeight: bottomMaxHeight }} onLayout={event => setBottomHeight(event.nativeEvent.layout.height)} className="absolute bottom-0 left-0 right-0" edges={['bottom', 'left', 'right']} pointerEvents="box-none">
      <ScrollView testID="ar-bottom-utility-body" className="grow-0 shrink" contentContainerClassName="items-center px-4 pb-3" pointerEvents="box-none">
        <View className="flex-row flex-wrap items-center justify-center gap-3 rounded-card bg-ar-panel p-2">{bottom}</View>
      </ScrollView>
    </SafeOverlay>}
  </>;
}

export function ArPreparationPage({ title, cover, onBack, children }: {
  title: string; cover?: DestinationMedia; onBack(): void; children: React.ReactNode;
}) {
  const { t } = useTranslation();
  const [failed, setFailed] = useState(false);
  const [height, setHeight] = useState(0);
  const { top } = useSafeAreaInsets();
  return <SafeOverlay className="flex-1 bg-page" edges={['bottom', 'left', 'right']}>
    <FocusedStatusBar style="light" />
    <ScrollView className="flex-1" contentContainerClassName="gap-4 pb-8">
      <DestinationPhotoCard id="ar-preparation" source={cover?.source} containImage={cover?.kind === 'emblem'} fullBleed
        failed={failed} onImageError={() => setFailed(true)}>
        <View style={{ paddingTop: top }} onLayout={event => setHeight(event.nativeEvent.layout.height)}>
          <View className={cover && !failed ? 'min-h-48' : 'min-h-8'} />
          <View className="relative overflow-hidden">
            {cover && !failed && cover.kind !== 'emblem' && height > 0 && <>
              <Image source={cover.source} blurRadius={12} resizeMode="cover" accessible={false}
                style={{ position: 'absolute', bottom: 0, width: '100%', height }} />
              <View className="absolute inset-0 bg-brand-strong/80" pointerEvents="none" />
            </>}
            <View className="min-h-20 flex-row items-center gap-3 p-4">
              <Button isIconOnly variant="secondary" className="size-12" accessibilityLabel={t('destinationAr.exit')} onPress={onBack}>
                <Ionicons name="arrow-back" size={24} accessible={false} />
              </Button>
              <Text accessibilityRole="header" className="min-w-0 flex-1 font-sans text-section font-ui-bold text-white">{title}</Text>
            </View>
          </View>
        </View>
      </DestinationPhotoCard>
      <View className="gap-4 px-4">
        {cover && !failed && <Text className="font-sans text-xs text-muted">{formatImageSource(t, cover.credit)}</Text>}
        {children}
      </View>
    </ScrollView>
  </SafeOverlay>;
}
