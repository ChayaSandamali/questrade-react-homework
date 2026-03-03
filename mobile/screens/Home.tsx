import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  Animated,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useCallback, useRef, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import FAB from '../components/FAB';
import LotteryCard from '../components/LotteryCard';
import RegisterModal from '../components/RegisterModal';
import { useLotteries } from '../hooks/useLotteries';
import { useToast } from '../context/ToastContext';
import { getRegisteredLotteryIds } from '../storage/registeredLotteries';
import type { Lottery } from '../api/lottery';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Lottery>);

const HEADER_EXPANDED_HEIGHT = 120;
const HEADER_COLLAPSED_HEIGHT = 56;
const SCROLL_RANGE = 100;

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  const { showToast } = useToast();
  const {
    lotteries,
    loading,
    error,
    filter,
    setFilter,
    filteredLotteries,
    load,
    refresh,
  } = useLotteries();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set());
  const [registerModalVisible, setRegisterModalVisible] = useState(false);

  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollHandler = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false },
  );
  const headerHeight = scrollY.interpolate({
    inputRange: [0, SCROLL_RANGE],
    outputRange: [HEADER_EXPANDED_HEIGHT, HEADER_COLLAPSED_HEIGHT],
    extrapolate: 'clamp',
  });
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_RANGE],
    outputRange: [1, 0.85],
    extrapolate: 'clamp',
  });
  const headerScale = scrollY.interpolate({
    inputRange: [0, SCROLL_RANGE],
    outputRange: [1, 0.88],
    extrapolate: 'clamp',
  });
  const headerAnimatedStyle = {
    height: headerHeight,
    opacity: headerOpacity,
    transform: [{ scale: headerScale }],
  };

  useFocusEffect(
    useCallback(() => {
      load();
      getRegisteredLotteryIds().then((ids) => setRegisteredIds(new Set(ids)));
    }, [load]),
  );

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleRegisterSuccess = useCallback((registered: string[]) => {
    setSelectedIds(new Set());
    setRegisteredIds((prev) => new Set([...prev, ...registered]));
    showToast('Registered to lotteries');
  }, [showToast]);

  const renderItem = useCallback(
    ({ item }: { item: Lottery }) => (
      <LotteryCard
        lottery={item}
        isSelected={item.status !== 'finished' && selectedIds.has(item.id)}
        isRegistered={registeredIds.has(item.id)}
        onSelect={
          item.status !== 'finished' && !registeredIds.has(item.id)
            ? () => handleToggleSelect(item.id)
            : undefined
        }
        onRefresh={refresh}
      />
    ),
    [selectedIds, registeredIds, handleToggleSelect, refresh],
  );

  const keyExtractor = useCallback((item: Lottery) => item.id, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.headerOverlay, headerAnimatedStyle]}>
        <View style={styles.header} pointerEvents="box-none">
          <Text style={styles.title}>Lotteries</Text>
          <MaterialIcons name="casino" size={28} color="#0a7ea4" style={styles.titleIcon} />
        </View>
        <View style={styles.filterRow} pointerEvents="box-none">
          <TextInput
            style={styles.filterInput}
            value={filter}
            onChangeText={setFilter}
            placeholder="Filter lotteries"
            placeholderTextColor="#999"
          />
          <MaterialIcons name="search" size={22} color="#666" style={styles.searchIcon} />
        </View>
      </Animated.View>

      {loading && (
        <View style={[styles.loadingContainer, { paddingTop: HEADER_EXPANDED_HEIGHT }]}>
          <ActivityIndicator size="large" color="#0a7ea4" />
        </View>
      )}

      {error && !loading && (
        <View style={[styles.errorContainer, { paddingTop: HEADER_EXPANDED_HEIGHT }]}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && !error && filteredLotteries.length > 0 && (
        <AnimatedFlatList
          data={filteredLotteries}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          contentContainerStyle={[
            styles.listContent,
            { paddingTop: HEADER_EXPANDED_HEIGHT + 4 },
          ]}
          ListFooterComponent={<View style={styles.listFooter} />}
        />
      )}

      {!loading && !error && filteredLotteries.length === 0 && lotteries.length === 0 && (
        <View style={[styles.emptyContainer, { paddingTop: HEADER_EXPANDED_HEIGHT }]}>
          <MaterialIcons name="inbox" size={48} color="#999" />
          <Text style={styles.emptyTitle}>
            There are no lotteries currently
          </Text>
        </View>
      )}

      {!loading && !error && filteredLotteries.length === 0 && lotteries.length > 0 && (
        <View style={[styles.emptyContainer, { paddingTop: HEADER_EXPANDED_HEIGHT }]}>
          <Text style={styles.noResultsText}>
            No search results for `{filter.trim()}`
          </Text>
        </View>
      )}

      <View style={styles.fabRow}>
        <Pressable
          style={[
            styles.registerButton,
            selectedIds.size === 0 && styles.registerButtonDisabled,
          ]}
          onPress={() => setRegisterModalVisible(true)}
          disabled={selectedIds.size === 0}
        >
          <Text style={styles.registerButtonText}>Register</Text>
        </Pressable>
      </View>

      <RegisterModal
        visible={registerModalVisible}
        onClose={() => setRegisterModalVisible(false)}
        selectedLotteryIds={Array.from(selectedIds)}
        onSuccess={handleRegisterSuccess}
      />

      <FAB onPress={() => navigation.navigate('AddLottery')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    overflow: 'hidden',
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  titleIcon: {
    marginLeft: 4,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 12,
  },
  filterInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000',
  },
  searchIcon: {
    marginLeft: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
  },
  errorContainer: {
    padding: 24,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 15,
    color: '#d32f2f',
    textAlign: 'center',
  },
  listContent: {
    paddingTop: 4,
    paddingBottom: 24,
  },
  listFooter: {
    height: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 17,
    color: '#666',
    marginTop: 16,
    textAlign: 'center',
  },
  noResultsText: {
    fontSize: 17,
    color: '#666',
    textAlign: 'center',
  },
  fabRow: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 80,
    alignItems: 'flex-start',
  },
  registerButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  registerButtonDisabled: {
    opacity: 0.5,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;
