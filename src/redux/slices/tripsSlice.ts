/**
 * Uber_bet - Trips Redux Slice
 * Feature: Trip management state
 * Branch: feature/redux-trips
 * Commit: feat: create trips Redux slice for trip management
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TripsState, Trip } from '../../types';

/**
 * Async thunk for requesting a new trip
 */
export const requestTrip = createAsyncThunk(
  'trips/request',
  async (tripData: Omit<Trip, 'id' | 'status' | 'createdAt'>, { rejectWithValue }) => {
    try {
      const trip: Trip = {
        ...tripData,
        id: `trip_${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      return trip;
    } catch (error) {
      return rejectWithValue('Failed to request trip');
    }
  }
);

/**
 * Async thunk for fetching trip history
 */
export const fetchTrips = createAsyncThunk(
  'trips/fetchTrips',
  async (userId: string, { rejectWithValue }) => {
    try {
      // API call would go here
      return [];
    } catch (error) {
      return rejectWithValue('Failed to fetch trips');
    }
  }
);

/**
 * Async thunk for updating trip status
 */
export const updateTripStatus = createAsyncThunk(
  'trips/updateStatus',
  async (
    { tripId, status }: { tripId: string; status: Trip['status'] },
    { rejectWithValue }
  ) => {
    try {
      return { tripId, status };
    } catch (error) {
      return rejectWithValue('Failed to update trip status');
    }
  }
);

const initialState: TripsState = {
  currentTrip: null,
  trips: [],
  isLoading: false,
  error: null,
};

/**
 * Trips slice managing trip state
 */
const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    /**
     * Sets the current active trip
     */
    setCurrentTrip: (state, action: PayloadAction<Trip | null>) => {
      state.currentTrip = action.payload;
    },

    /**
     * Clears any trip-related errors
     */
    clearError: (state) => {
      state.error = null;
    },

    /**
     * Adds a trip to the history
     */
    addTripToHistory: (state, action: PayloadAction<Trip>) => {
      state.trips.push(action.payload);
    },

    /**
     * Updates trip route with real-time data
     */
    updateTripRoute: (state, action: PayloadAction<{ tripId: string; route: any[] }>) => {
      if (state.currentTrip?.id === action.payload.tripId) {
        state.currentTrip.route = action.payload.route;
      }
    },

    /**
     * Cancels current trip
     */
    cancelTrip: (state) => {
      if (state.currentTrip) {
        state.currentTrip.status = 'cancelled';
      }
    },
  },
  extraReducers: (builder) => {
    // Request trip cases
    builder
      .addCase(requestTrip.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(requestTrip.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentTrip = action.payload;
      })
      .addCase(requestTrip.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch trips cases
    builder
      .addCase(fetchTrips.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTrips.fulfilled, (state, action) => {
        state.isLoading = false;
        state.trips = action.payload;
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update trip status cases
    builder.addCase(updateTripStatus.fulfilled, (state, action) => {
      if (state.currentTrip?.id === action.payload.tripId) {
        state.currentTrip.status = action.payload.status;
      }
      const trip = state.trips.find((t) => t.id === action.payload.tripId);
      if (trip) {
        trip.status = action.payload.status;
      }
    });
  },
});

export const { setCurrentTrip, clearError, addTripToHistory, updateTripRoute, cancelTrip } =
  tripsSlice.actions;
export default tripsSlice.reducer;
