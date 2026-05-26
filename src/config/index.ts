/**
 * Uber_bet - Global Configuration Loader
 * Feature: Load and validate application configuration
 * Branch: feature/config
 * Commit: feat: add global configuration loader
 */

import { ENV, validateConfig } from './env';
import { FIREBASE_CONFIG, API_CONFIG } from '../constants';

/**
 * Initialize application configuration
 * Validates that all required keys are configured
 */
export const initializeConfig = (): boolean => {
  console.log('Initializing Uber_bet configuration...');

  // Validate environment configuration
  if (!validateConfig()) {
    console.warn(
      'Some configuration values are missing. ' +
      'Please configure .env.local with required values.'
    );
  }

  // Log configuration status
  if (ENV.DEBUG) {
    console.log('Configuration loaded:');
    console.log('- Firebase configured:', !!FIREBASE_CONFIG.apiKey);
    console.log('- Google APIs configured:', !!API_CONFIG.GOOGLE_PLACES_API_KEY);
    console.log('- Stripe configured:', !!API_CONFIG.STRIPE_PUBLISHABLE_KEY);
    console.log('- Mercado Libre configured:', !!API_CONFIG.MERCADO_LIBRE_PUBLIC_KEY);
    console.log('- API Base URL:', ENV.API_BASE_URL);
  }

  return true;
};

export default {
  ENV,
  initializeConfig,
};
