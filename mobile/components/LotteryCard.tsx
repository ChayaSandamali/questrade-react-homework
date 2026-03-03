import { StyleSheet, View, Text, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { Lottery } from '../api/lottery';

type LotteryCardProps = {
  lottery: Lottery;
  isSelected?: boolean;
  isRegistered?: boolean;
  onSelect?: () => void;
  onRefresh?: () => void;
};

const LotteryCard = ({
  lottery,
  isSelected,
  isRegistered,
  onSelect,
  onRefresh,
}: LotteryCardProps) => {
  const isFinished = lottery.status === 'finished';
  const selectable = !isFinished && !isRegistered;
  const showRefresh = onRefresh && !isFinished && !isRegistered;

  const handlePress = () => {
    if (selectable && onSelect) onSelect();
  };

  return (
    <Pressable
      style={[
        styles.card,
        isFinished && styles.cardFinished,
        isRegistered && styles.cardRegistered,
        isSelected && styles.cardSelected,
      ]}
      onPress={handlePress}
      disabled={!selectable}
    >
      {showRefresh && (
        <Pressable
          style={styles.refreshButton}
          onPress={(e) => {
            e.stopPropagation();
            onRefresh?.();
          }}
          hitSlop={8}
        >
          <MaterialIcons name="refresh" size={22} color="#666" />
        </Pressable>
      )}
      <Text style={styles.title} numberOfLines={1}>
        {lottery.name}
      </Text>
      <Text style={styles.prize} numberOfLines={1}>
        {lottery.prize}
      </Text>
      <Text style={styles.id} numberOfLines={1} ellipsizeMode="middle">
        {lottery.id}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    position: 'relative',
  },
  cardFinished: {
    opacity: 0.7,
    backgroundColor: '#f5f5f5',
  },
  cardRegistered: {
    opacity: 0.6,
    backgroundColor: '#e8e8e8',
  },
  cardSelected: {
    borderColor: '#0a7ea4',
    borderWidth: 2,
    backgroundColor: '#e6f4fe',
  },
  refreshButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
    padding: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
    paddingRight: 32,
  },
  prize: {
    fontSize: 15,
    color: '#666',
    marginBottom: 4,
  },
  id: {
    fontSize: 12,
    color: '#999',
  },
});

export default LotteryCard;
