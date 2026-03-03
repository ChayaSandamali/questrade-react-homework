import AsyncStorage from '@react-native-async-storage/async-storage';

const REGISTERED_LOTTERY_IDS_KEY = '@lottery/registeredIds';

export const getRegisteredLotteryIds = async (): Promise<string[]> => {
  try {
    const raw = await AsyncStorage.getItem(REGISTERED_LOTTERY_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
};

export const addRegisteredLotteryIds = async (
  ids: string[],
): Promise<void> => {
  if (ids.length === 0) return;
  const existing = await getRegisteredLotteryIds();
  const merged = [...new Set([...existing, ...ids])];
  await AsyncStorage.setItem(
    REGISTERED_LOTTERY_IDS_KEY,
    JSON.stringify(merged),
  );
};
