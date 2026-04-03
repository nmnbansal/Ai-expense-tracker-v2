import AsyncStorage from "@react-native-async-storage/async-storage";

export const StorageKeys = {
  authUser: "@trackwise_ai/auth_user"
} as const;

export const storage = {
  setString: async (key: string, value: string): Promise<void> => {
    await AsyncStorage.setItem(key, value);
  },

  getString: async (key: string): Promise<string | null> => {
    return AsyncStorage.getItem(key);
  },

  remove: async (key: string): Promise<void> => {
    await AsyncStorage.removeItem(key);
  },

  setObject: async <T>(key: string, value: T): Promise<void> => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },

  getObject: async <T>(key: string): Promise<T | null> => {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as T;
  }
};
