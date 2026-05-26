/**
 * Uber_bet - Custom React Hooks
 * Feature: Reusable logic hooks
 * Branch: feature/hooks
 * Commit: feat: add custom React hooks for common operations
 */

import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../types';
import { getAuthTokens } from '../utils/storage';

/**
 * Hook for managing async operations (loading, error, data)
 * @param asyncFunction - Async function to execute
 * @param immediate - Whether to execute immediately (default: true)
 * @returns object - { data, loading, error, execute }
 */
export const useAsync = <T,>(
  asyncFunction: () => Promise<T>,
  immediate: boolean = true
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await asyncFunction();
      setData(response);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { data, loading, error, execute };
};

/**
 * Hook for managing form state and validation
 * @param initialValues - Initial form values
 * @param onSubmit - Submit callback
 * @returns object - { values, errors, touched, setFieldValue, setFieldTouched, handleSubmit }
 */
export const useForm = <T extends Record<string, any>>(
  initialValues: T,
  onSubmit: (values: T) => Promise<void>
) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setFieldValue = useCallback((field: string, value: any) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const setFieldTouched = useCallback((field: string, isTouched: boolean = true) => {
    setTouched((prev) => ({
      ...prev,
      [field]: isTouched,
    }));
  }, []);

  const handleSubmit = useCallback(
    async (e?: any) => {
      if (e?.preventDefault) {
        e.preventDefault();
      }

      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [onSubmit, values]
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setFieldValue,
    setFieldTouched,
    setErrors,
    handleSubmit,
    reset: () => {
      setValues(initialValues);
      setErrors({});
      setTouched({});
    },
  };
};

/**
 * Hook for managing authentication state
 * @returns object - { isAuthenticated, user, loading, logout }
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: AppState) => state.auth);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const { token } = await getAuthTokens();
      if (token) {
        // Token exists, user is authenticated
        setIsInitialized(true);
      } else {
        setIsInitialized(true);
      }
    };

    initAuth();
  }, []);

  return {
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    isLoading: auth.isLoading,
    error: auth.error,
    isInitialized,
  };
};

/**
 * Hook for debounced value
 * @param value - Value to debounce
 * @param delay - Debounce delay in milliseconds
 * @returns debouncedValue - Debounced value
 */
export const useDebounce = <T,>(value: T, delay: number = 500): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

/**
 * Hook for throttled callback
 * @param callback - Callback to throttle
 * @param delay - Throttle delay in milliseconds
 * @returns throttled callback
 */
export const useThrottle = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  const lastRun = useCallback(() => new Date(), []);
  const [lastRunTime, setLastRunTime] = useState(0);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = new Date().getTime();
      if (now - lastRunTime >= delay) {
        callback(...args);
        setLastRunTime(now);
      }
    },
    [callback, delay, lastRunTime]
  );
};

/**
 * Hook for previous value
 * @param value - Current value
 * @returns previous value
 */
export const usePrevious = <T,>(value: T): T | undefined => {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};

/**
 * Hook for mounting state
 * @returns boolean - True if component is mounted
 */
export const useIsMounted = (): boolean => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  return isMounted;
};

// Required import for useRef
import { useRef } from 'react';

/**
 * Hook for managing state with initial value from storage
 * @param key - Storage key
 * @param initialValue - Initial value if storage is empty
 * @returns array - [value, setValue]
 */
export const useLocalStorage = <T,>(key: string, initialValue: T): [T, (value: T) => void] => {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  // Load from storage on mount
  useEffect(() => {
    const loadValue = async () => {
      try {
        const { getFromStorage } = await import('../utils/storage');
        const stored = await getFromStorage<T>(key);
        if (stored !== null) {
          setValue(stored);
        }
      } catch (error) {
        console.error(`Error loading from storage [${key}]:`, error);
      } finally {
        setIsLoading(false);
      }
    };

    loadValue();
  }, [key]);

  // Save to storage when value changes
  const handleSetValue = useCallback(
    (newValue: T) => {
      setValue(newValue);
      const { saveToStorage } = require('../utils/storage');
      saveToStorage(key, newValue);
    },
    [key]
  );

  return [value, handleSetValue];
};
