/**
 * Uber_bet - UI Redux Slice
 * Feature: UI state management
 * Branch: feature/redux-ui
 * Commit: feat: create UI Redux slice for global UI state
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState } from '../../types';

const initialState: UIState = {
  loading: false,
  error: null,
  bottomSheetVisible: false,
};

/**
 * UI slice managing global UI state
 */
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    /**
     * Shows a loading indicator
     */
    showLoading: (state) => {
      state.loading = true;
    },

    /**
     * Hides the loading indicator
     */
    hideLoading: (state) => {
      state.loading = false;
    },

    /**
     * Sets an error message
     */
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Clears any error messages
     */
    clearError: (state) => {
      state.error = null;
    },

    /**
     * Shows the bottom sheet
     */
    showBottomSheet: (state) => {
      state.bottomSheetVisible = true;
    },

    /**
     * Hides the bottom sheet
     */
    hideBottomSheet: (state) => {
      state.bottomSheetVisible = false;
    },

    /**
     * Toggles bottom sheet visibility
     */
    toggleBottomSheet: (state) => {
      state.bottomSheetVisible = !state.bottomSheetVisible;
    },

    /**
     * Resets UI state to initial values
     */
    resetUI: () => initialState,
  },
});

export const {
  showLoading,
  hideLoading,
  setError,
  clearError,
  showBottomSheet,
  hideBottomSheet,
  toggleBottomSheet,
  resetUI,
} = uiSlice.actions;
export default uiSlice.reducer;
