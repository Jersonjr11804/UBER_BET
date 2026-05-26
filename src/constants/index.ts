/**
 * Uber_bet - Application Constants
 * Feature: Global constants and configuration
 * Branch: feature/constants
 * Commit: feat: add application constants and configuration
 */

// ============================================
// API Configuration
// ============================================

export const API_CONFIG = {
  GOOGLE_PLACES_API_KEY: 'YOUR_GOOGLE_PLACES_API_KEY_HERE',
  GOOGLE_MAPS_API_KEY: 'YOUR_GOOGLE_MAPS_API_KEY_HERE',
  STRIPE_PUBLISHABLE_KEY: 'YOUR_STRIPE_PUBLISHABLE_KEY_HERE',
  MERCADO_LIBRE_PUBLIC_KEY: 'YOUR_MERCADO_LIBRE_PUBLIC_KEY_HERE',
};

export const FIREBASE_CONFIG = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_FIREBASE_AUTH_DOMAIN',
  projectId: 'YOUR_FIREBASE_PROJECT_ID',
  storageBucket: 'YOUR_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_FIREBASE_MESSAGING_SENDER_ID',
  appId: 'YOUR_FIREBASE_APP_ID',
};

// ============================================
// Vehicle Categories
// ============================================

export const VEHICLE_CATEGORIES = {
  ECONOMICO: {
    id: 'economico',
    name: 'Económico',
    pricePerKm: 1.5,
    baseFare: 2.5,
    icon: 'car',
  },
  XL: {
    id: 'xl',
    name: 'XL',
    pricePerKm: 2.0,
    baseFare: 3.5,
    icon: 'car',
  },
  PREMIUM: {
    id: 'premium',
    name: 'Premium',
    pricePerKm: 3.0,
    baseFare: 5.0,
    icon: 'car',
  },
};

// ============================================
// Languages
// ============================================

export const LANGUAGES = {
  SPANISH: {
    code: 'es',
    name: 'Español',
  },
  ENGLISH: {
    code: 'en',
    name: 'English',
  },
};

export const GENDER_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
];

// ============================================
// Validation Rules
// ============================================

export const VALIDATION_RULES = {
  MIN_NAME_LENGTH: 3,
  MAX_NAME_LENGTH: 50,
  MIN_PHONE_LENGTH: 10,
  MAX_PHONE_LENGTH: 15,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\d{10,15}$/,
};

// ============================================
// UI Dimensions
// ============================================

export const DIMENSIONS = {
  PADDING: 16,
  MARGIN: 16,
  BORDER_RADIUS: 8,
  ICON_SIZE: 24,
  BUTTON_HEIGHT: 48,
};

// ============================================
// Colors
// ============================================

export const COLORS = {
  PRIMARY: '#000000',
  SECONDARY: '#FFFFFF',
  SUCCESS: '#10B981',
  ERROR: '#EF4444',
  WARNING: '#F59E0B',
  INFO: '#3B82F6',
  BORDER: '#E5E7EB',
  BACKGROUND: '#F9FAFB',
  TEXT_PRIMARY: '#111827',
  TEXT_SECONDARY: '#6B7280',
  DISABLED: '#D1D5DB',
};

// ============================================
// API Endpoints
// ============================================

export const API_ENDPOINTS = {
  BASE_URL: 'https://api.ubernet.example.com',
  USERS: '/users',
  TRIPS: '/trips',
  DRIVERS: '/drivers',
  PAYMENTS: '/payments',
  TRACKING: '/tracking',
};

// ============================================
// Time and Duration Constants
// ============================================

export const TIME_CONSTANTS = {
  DEBOUNCE_DELAY: 300,
  REQUEST_TIMEOUT: 30000, // 30 seconds
  LOCATION_UPDATE_INTERVAL: 5000, // 5 seconds
  SESSION_TIMEOUT: 1800000, // 30 minutes
};

// ============================================
// Storage Keys
// ============================================

export const STORAGE_KEYS = {
  USER_DATA: '@ubernet_user_data',
  AUTH_TOKEN: '@ubernet_auth_token',
  REFRESH_TOKEN: '@ubernet_refresh_token',
  USER_PREFERENCES: '@ubernet_user_preferences',
  TRIP_HISTORY: '@ubernet_trip_history',
  PAYMENT_METHODS: '@ubernet_payment_methods',
};

// ============================================
// Status Codes
// ============================================

export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};
