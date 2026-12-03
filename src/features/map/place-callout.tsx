import { Text, View } from 'react-native';
import { Callout } from 'react-native-maps';
import { withUniwind } from 'uniwind';

const StyledCallout = withUniwind(Callout);

/** Native info-window content only: pins keep their native rendering path. */
export function PlaceCallout({ name, description }: { name: string; description?: string }) {
  return <StyledCallout tooltip accessibilityLabel={description ? `${name}\n${description}` : name}>
    <View className="w-56 rounded-card border border-outline bg-surface px-4 py-3">
      <View className="border-l-2 border-brand-primary pl-3">
        <Text className="font-sans text-sm font-semibold text-foreground">{name}</Text>
        {description && <Text className="mt-1 font-sans text-xs text-muted">{description}</Text>}
      </View>
    </View>
  </StyledCallout>;
}
