import { StyleSheet, Pressable, View, Text, ViewStyle } from 'react-native';

type FABProps = {
  onPress: () => void;
  label?: string;
  style?: ViewStyle;
};

const FAB = ({ onPress, label = '+', style }: FABProps) => (
    <Pressable
      style={({ pressed }) => [
        styles.fab,
        pressed && styles.fabPressed,
        style,
      ]}
      onPress={onPress}
    >
      <View style={styles.fabContent}>
        <Text style={styles.fabLabel}>{label}</Text>
      </View>
    </Pressable>
);

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0a7ea4',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabPressed: {
    opacity: 0.9,
  },
  fabContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabLabel: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default FAB;
