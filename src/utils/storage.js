// Small helper (kept for future use)
import AsyncStorage from '@react-native-async-storage/async-storage';

export const get = async (k)=> JSON.parse(await AsyncStorage.getItem(k) || 'null');
export const set = async (k,v)=> await AsyncStorage.setItem(k, JSON.stringify(v));
