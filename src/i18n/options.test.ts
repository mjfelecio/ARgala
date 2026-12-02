import { createInstance } from 'i18next';
import { expect, it } from 'vitest';
import { localizationOptions } from './options';
it('uses Korean/Japanese resources without English fallback', async () => {
  const instance = createInstance(); await instance.init({ ...localizationOptions, lng: 'ja', fallbackLng: false });
  expect(instance.t('map.title')).toBe('近くの場所');
  expect(instance.t('location.denied')).toBe('周辺の場所を探すには、位置情報へのアクセスを許可してください。');
  await instance.changeLanguage('ko'); expect(instance.t('map.title')).toBe('주변 장소');
});

function leafKeys(resources: object, prefix = ''): string[] {
  return Object.entries(resources).flatMap(([key, value]) => {
    const path = prefix + key;
    return typeof value === 'string' ? [path] : leafKeys(value, path + '.');
  });
}

it.each(['ja', 'ko'] as const)('covers all English UI keys in %s without fallback', async lng => {
  const instance = createInstance();
  await instance.init({ ...localizationOptions, lng, fallbackLng: false });
  const missing = leafKeys(localizationOptions.resources.en.translation)
    .filter(key => !key.endsWith('_one') && !instance.exists(key));
  expect(missing).toEqual([]);
});
