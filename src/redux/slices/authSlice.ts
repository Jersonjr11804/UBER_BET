/**
 * Uber_bet - Auth Redux Slice
 * Feature: Authentication state management
 * Branch: feature/redux-auth
 * Commit: feat: create authentication Redux slice
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';

/**
 * Async thunk for logging in user with email and password
 */
export const loginUser = createAsyncThunk(
  'auth/login',
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      // Firebase authentication would go here
      // This is a placeholder implementation
      const response = await new Promise<User>((resolve) => {
        setTimeout(() => {
          resolve({
            id: '1',
            email,
            fullName: 'User',
            phone: '',
            gender: 'other',
            language: 'en',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }, 1000);
      });
      return response;
    } catch (error) {
      return rejectWithValue('Login failed');
    }
  }
);

/**
 * Async thunk for registering a new user
 */
export const registerUser = createAsyncThunk(
  'auth/register',
  async (
    userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'> & { password: string },
    { rejectWithValue }
  ) => {
    try {
      // Firebase registration would go here
      const response: User = {
        ...userData,
        id: `user_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return response;
    } catch (error) {
      return rejectWithValue('Registration failed');
    }
  }
);

/**
 * Async thunk for logging out user
 */
export const logoutUser = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    // Firebase logout would go here
    return null;
  } catch (error) {
    return rejectWithValue('Logout failed');
  }
});

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

/**
 * Auth slice managing authentication state
 */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Clears any authentication errors
     */
    clearError: (state) => {
      state.error = null;
    },

    /**
     * Updates user profile information
     */
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },

    /**
     * Sets user manually (useful for initialization)
     */
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = action.payload !== null;
    },
  },
  extraReducers: (builder) => {
    // Login user cases
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // Register user cases
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // Logout user cases
    builder
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, updateUserProfile, setUser } = authSlice.actions;
export default authSlice.reducer;
