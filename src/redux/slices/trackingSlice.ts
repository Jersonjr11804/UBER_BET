/**
 * Uber_bet - Tracking Redux Slice
 * Feature: Real-time driver tracking state
 * Branch: feature/redux-tracking
 * Commit: feat: create tracking Redux slice for real-time updates
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TrackingState, DriverLocation, LatLng } from '../../types';

const initialState: TrackingState = {
  driverLocation: null,
  route: [],
  estimatedArrival: 0,
};

/**
 * Tracking slice managing real-time tracking state
 */
const trackingSlice = createSlice({
  name: 'tracking',
  initialState,
  reducers: {
    /**
     * Updates driver's current location
     */
    updateDriverLocation: (state, action: PayloadAction<DriverLocation>) => {
      state.driverLocation = action.payload;
    },

    /**
     * Updates the complete route for the trip
     */
    setRoute: (state, action: PayloadAction<LatLng[]>) => {
      state.route = action.payload;
    },

    /**
     * Adds a waypoint to the current route
     */
    addWaypoint: (state, action: PayloadAction<LatLng>) => {
      state.route.push(action.payload);
    },

    /**
     * Updates estimated arrival time in seconds
     */
    updateEstimatedArrival: (state, action: PayloadAction<number>) => {
      state.estimatedArrival = action.payload;
    },

    /**
     * Clears all tracking data
     */
    clearTracking: (state) => {
      state.driverLocation = null;
      state.route = [];
      state.estimatedArrival = 0;
    },

    /**
     * Resets tracking state to initial values
     */
    resetTracking: () => initialState,
  },
});

export const {
  updateDriverLocation,
  setRoute,
  addWaypoint,
  updateEstimatedArrival,
  clearTracking,
  resetTracking,
} = trackingSlice.actions;
export default trackingSlice.reducer;
