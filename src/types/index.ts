/**
 * Uber_bet - Global TypeScript Definitions
 * Feature: Type definitions for the entire application
 * Branch: feature/type-definitions
 * Commit: feat: add comprehensive type definitions
 */

// ============================================
// User and Authentication Types
// ============================================

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  gender: 'male' | 'female' | 'other';
  language: 'es' | 'en';
  photoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// ============================================
// Trip and Location Types
// ============================================

export interface Location {
  latitude: number;
  longitude: number;
  address: string;
}

export interface VehicleCategory {
  id: 'economico' | 'xl' | 'premium';
  name: string;
  pricePerKm: number;
  baseFare: number;
  icon: string;
}

export interface Trip {
  id: string;
  passengerId: string;
  driverId?: string;
  pickupLocation: Location;
  dropoffLocation: Location;
  vehicleCategory: VehicleCategory['id'];
  estimatedFare: number;
  actualFare?: number;
  distance: number; // in kilometers
  duration: number; // in seconds
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: string;
  completedAt?: string;
  route?: LatLng[];
}

export interface TripHistoryItem {
  id: string;
  destinationAddress: string;
  date: string;
  fare: number;
  distance: number;
}

// ============================================
// Payment Types
// ============================================

export interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'debit_card' | 'mercado_libre';
  isDefault: boolean;
  lastFour?: string;
}

export interface Payment {
  id: string;
  tripId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: PaymentMethod;
  createdAt: string;
  transactionId?: string;
}

// ============================================
// Real-time Tracking Types
// ============================================

export interface DriverLocation {
  driverId: string;
  latitude: number;
  longitude: number;
  heading: number;
  timestamp: string;
}

export interface TrackingState {
  driverLocation: DriverLocation | null;
  route: LatLng[];
  estimatedArrival: number; // in seconds
}

// ============================================
// Google Maps Types
// ============================================

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Place {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText?: string;
}

export interface DirectionsResult {
  distance: {
    text: string;
    value: number; // meters
  };
  duration: {
    text: string;
    value: number; // seconds
  };
  polyline: string;
}

// ============================================
// Redux State Types
// ============================================

export interface AppState {
  auth: AuthState;
  trips: TripsState;
  tracking: TrackingState;
  ui: UIState;
}

export interface TripsState {
  currentTrip: Trip | null;
  trips: Trip[];
  isLoading: boolean;
  error: string | null;
}

export interface UIState {
  loading: boolean;
  error: string | null;
  bottomSheetVisible: boolean;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

// ============================================
// Navigation Types
// ============================================

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Home: undefined;
  TripRequest: undefined;
  Tracking: { tripId: string };
  Payment: { tripId: string; fare: number };
  TripsHistory: undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type HomeTabParamList = {
  HomeScreen: undefined;
  ProfileTab: undefined;
};
