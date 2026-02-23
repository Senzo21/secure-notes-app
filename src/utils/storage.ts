import AsyncStorage from "@react-native-async-storage/async-storage";

export const get = async <T>(key: string): Promise<T | null> => {
  const stored = await AsyncStorage.getItem(key);
  return stored ? (JSON.parse(stored) as T) : null;
};

export const set = async <T>(key: string, value: T): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};
