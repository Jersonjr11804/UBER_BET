/**
 * Uber_bet - Redux Store Configuration
 * Feature: Centralized state management setup
 * Branch: feature/redux-setup
 * Commit: feat: configure Redux store with slices
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import tripsReducer from './slices/tripsSlice';
import trackingReducer from './slices/trackingSlice';
import uiReducer from './slices/uiSlice';

/**
 * Configure and create Redux store with all reducers
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    trips: tripsReducer,
    tracking: trackingReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore certain action types that may contain non-serializable data
        ignoredActions: ['firebase/login/fulfilled'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
