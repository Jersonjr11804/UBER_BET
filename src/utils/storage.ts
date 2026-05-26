/**
 * Uber_bet - Async Storage Utilities
 * Feature: Persistent data storage management
 * Branch: feature/storage
 * Commit: feat: add storage utilities for data persistence
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';

/**
 * Generic function to save data to AsyncStorage
 * @param key - Storage key
 * @param value - Value to store
 * @returns Promise<boolean> - Success status
 */
export const saveToStorage = async <T>(key: string, value: T): Promise<boolean> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error(`Error saving to storage [${key}]:`, error);
    return false;
  }
};

/**
 * Generic function to retrieve data from AsyncStorage
 * @param key - Storage key
 * @returns Promise<T | null> - Retrieved value or null
 */
export const getFromStorage = async <T>(key: string): Promise<T | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (!value) return null;
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`Error retrieving from storage [${key}]:`, error);
    return null;
  }
};

/**
 * Removes a specific item from storage
 * @param key - Storage key
 * @returns Promise<boolean> - Success status
 */
export const removeFromStorage = async (key: string): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from storage [${key}]:`, error);
    return false;
  }
};

/**
 * Clears all data from storage
 * @returns Promise<boolean> - Success status
 */
export const clearAllStorage = async (): Promise<boolean> => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

/**
 * Saves user authentication data
 * @param token - Authentication token
 * @param refreshToken - Refresh token
 * @returns Promise<boolean> - Success status
 */
export const saveAuthTokens = async (token: string, refreshToken: string): Promise<boolean> => {
  try {
    await AsyncStorage.multiSet([
      [STORAGE_KEYS.AUTH_TOKEN, token],
      [STORAGE_KEYS.REFRESH_TOKEN, refreshToken],
    ]);
    return true;
  } catch (error) {
    console.error('Error saving auth tokens:', error);
    return false;
  }
};

/**
 * Retrieves authentication tokens
 * @returns Promise with token and refreshToken
 */
export const getAuthTokens = async (): Promise<{ token: string | null; refreshToken: string | null }> => {
  try {
    const [token, refreshToken] = await AsyncStorage.multiGet([
      STORAGE_KEYS.AUTH_TOKEN,
      STORAGE_KEYS.REFRESH_TOKEN,
    ]);
    return {
      token: token[1],
      refreshToken: refreshToken[1],
    };
  } catch (error) {
    console.error('Error retrieving auth tokens:', error);
    return { token: null, refreshToken: null };
  }
};

/**
 * Clears all authentication data
 * @returns Promise<boolean> - Success status
 */
export const clearAuthData = async (): Promise<boolean> => {
  try {
    await AsyncStorage.multiRemove([STORAGE_KEYS.AUTH_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]);
    return true;
  } catch (error) {
    console.error('Error clearing auth data:', error);
    return false;
  }
};

/**
 * Saves user preferences (language, theme, etc.)
 * @param preferences - User preferences object
 * @returns Promise<boolean> - Success status
 */
export const saveUserPreferences = async (preferences: Record<string, any>): Promise<boolean> => {
  return saveToStorage(STORAGE_KEYS.USER_PREFERENCES, preferences);
};

/**
 * Retrieves user preferences
 * @returns Promise<object | null> - User preferences
 */
export const getUserPreferences = async (): Promise<Record<string, any> | null> => {
  return getFromStorage(STORAGE_KEYS.USER_PREFERENCES);
};
