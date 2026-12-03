import { Button } from 'heroui-native/button';
import { useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useJournal } from './context';

export function PassportFilmingActions() {
  const journal = useJournal();
  if (!journal?.setFilmingPassport) return null;
  return <FilmingActions key={journal.principalId} ready={journal.ready} active={journal.filmingStamps !== undefined}
    setFilmingPassport={journal.setFilmingPassport} />;
}

function FilmingActions({ ready, active, setFilmingPassport }: {
  ready: boolean;
  active: boolean;
  setFilmingPassport(enabled: boolean): Promise<boolean>;
}) {
  const { t } = useTranslation();
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function update(enabled: boolean) {
    if (!ready || pending.current) return;
    pending.current = true;
    setBusy(true);
    setFailed(false);
    try { setFailed(!await setFilmingPassport(enabled)); }
    finally { pending.current = false; setBusy(false); }
  }

  return <View className="mt-3 gap-2 border-t border-outline pt-4">
    <Text className="font-sans text-sm text-muted">{t(active ? 'settings.passportFilmingActive' : 'settings.passportFilmingDescription')}</Text>
    <Button variant="outline" className="h-auto min-h-12 py-2" isDisabled={!ready || busy}
      accessibilityLabel={t('settings.clearPassportStamps')} onPress={() => void update(true)}>
      <Button.Label className="shrink text-center">{t('settings.clearPassportStamps')}</Button.Label>
    </Button>
    {active && <Button variant="ghost" className="h-auto min-h-12 py-2" isDisabled={!ready || busy}
      accessibilityLabel={t('settings.restorePassportStamps')} onPress={() => void update(false)}>
      <Button.Label className="shrink text-center">{t('settings.restorePassportStamps')}</Button.Label>
    </Button>}
    {failed && <Text accessibilityRole="alert" className="font-sans text-sm text-danger">{t('journal.saveFailed')}</Text>}
  </View>;
}
