import type { TFunction } from 'i18next';

export function formatImageSource(t: TFunction, credit: string) {
  const source = credit.replace(/^(?:\s*(?:source|credit)\s*[:：])+\s*/i, '');
  return t('destinationRing.imageSource', { source });
}
