import Ionicons from '@expo/vector-icons/Ionicons';
import { useThemeColor } from 'heroui-native/hooks';
import { Spinner } from 'heroui-native/spinner';
import { Text, View } from 'react-native';

export function SearchFeedback({ state, title, description }: {
  state: 'loading' | 'empty' | 'failed';
  title: string;
  description?: string;
}) {
  const [accent, danger] = useThemeColor(['accent', 'danger']);
  return <View testID={`place-search-${state}`} className="flex-row items-start gap-3 rounded-card bg-mint p-3">
    <View className="size-9 shrink-0 items-center justify-center rounded-pill bg-surface" accessible={false}>
      {state === 'loading' ? <Spinner size="sm" color={accent} />
        : <Ionicons name={state === 'failed' ? 'alert-circle-outline' : 'search-outline'} size={20}
            color={state === 'failed' ? danger : accent} accessible={false} />}
    </View>
    <View className="min-w-0 flex-1 gap-1">
      <Text accessibilityLiveRegion="polite" className="font-sans text-sm font-ui-semibold text-brand-strong">{title}</Text>
      {!!description && <Text className="font-sans text-sm text-muted">{description}</Text>}
    </View>
  </View>;
}
