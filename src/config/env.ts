/**
 * Uber_bet - Environment Configuration
 * Feature: Environment variables and configuration management
 * Branch: feature/config
 * Commit: feat: add environment configuration file
 */

// Copy this file to .env.local and fill in your actual values

export const ENV = {
  // Firebase Configuration
  FIREBASE_API_KEY: process.env.REACT_APP_FIREBASE_API_KEY || '',
  FIREBASE_AUTH_DOMAIN: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || '',
  FIREBASE_PROJECT_ID: process.env.REACT_APP_FIREBASE_PROJECT_ID || '',
  FIREBASE_STORAGE_BUCKET: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || '',
  FIREBASE_MESSAGING_SENDER_ID: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '',
  FIREBASE_APP_ID: process.env.REACT_APP_FIREBASE_APP_ID || '',

  // Google APIs
  GOOGLE_PLACES_API_KEY: process.env.REACT_APP_GOOGLE_PLACES_API_KEY || '',
  GOOGLE_MAPS_API_KEY: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',

  // Payment Gateways
  STRIPE_PUBLISHABLE_KEY: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '',
  MERCADO_LIBRE_PUBLIC_KEY: process.env.REACT_APP_MERCADO_LIBRE_PUBLIC_KEY || '',

  // API Base URL
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'https://api.ubernet.example.com',

  // App Environment
  ENVIRONMENT: process.env.NODE_ENV || 'development',
  DEBUG: process.env.REACT_APP_DEBUG === 'true',
};

// Validate required configuration
export const validateConfig = (): boolean => {
  const requiredKeys = [
    'FIREBASE_API_KEY',
    'FIREBASE_PROJECT_ID',
    'GOOGLE_PLACES_API_KEY',
    'GOOGLE_MAPS_API_KEY',
  ];

  const missingKeys = requiredKeys.filter((key) => !ENV[key as keyof typeof ENV]);

  if (missingKeys.length > 0) {
    console.warn(
      'Missing required configuration keys:',
      missingKeys.join(', ')
    );
    return false;
  }

  return true;
};
