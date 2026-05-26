/**
 * Uber_bet - Payment Service
 * Feature: Stripe and Mercado Libre payment processing
 * Branch: feature/payment-gateway
 * Commit: feat: integrate Stripe and Mercado Libre payment gateways
 */

import { API_CONFIG } from '../../constants';
import { Payment, PaymentMethod } from '../../types';

/**
 * Initializes Stripe payment
 * @param amount - Amount in cents
 * @param currency - Currency code
 * @returns Promise<any> - Payment intent response
 */
export const createStripePaymentIntent = async (
  amount: number,
  currency: string = 'USD'
): Promise<any> => {
  try {
    // This would typically be called to your backend API
    // which then communicates with Stripe to create a payment intent
    const response = await fetch('https://api.ubernet.example.com/payments/stripe/create-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        currency,
        publishableKey: API_CONFIG.STRIPE_PUBLISHABLE_KEY,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create Stripe payment intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating Stripe payment intent:', error);
    throw error;
  }
};

/**
 * Processes payment with Stripe
 * @param paymentMethodId - Stripe payment method ID
 * @param clientSecret - Client secret from payment intent
 * @returns Promise<any> - Payment confirmation
 */
export const confirmStripePayment = async (
  paymentMethodId: string,
  clientSecret: string
): Promise<any> => {
  try {
    const response = await fetch('https://api.ubernet.example.com/payments/stripe/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentMethodId,
        clientSecret,
      }),
    });

    if (!response.ok) {
      throw new Error('Payment confirmation failed');
    }

    return await response.json();
  } catch (error) {
    console.error('Error confirming Stripe payment:', error);
    throw error;
  }
};

/**
 * Initializes Mercado Libre payment
 * @param amount - Amount in currency units
 * @param currency - Currency code
 * @param description - Payment description
 * @returns Promise<any> - Mercado Libre preference response
 */
export const createMercadoLibrePreference = async (
  amount: number,
  currency: string = 'COP',
  description: string = 'Uber_bet Trip'
): Promise<any> => {
  try {
    const response = await fetch(
      'https://api.ubernet.example.com/payments/mercado-libre/create-preference',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          currency,
          description,
          publicKey: API_CONFIG.MERCADO_LIBRE_PUBLIC_KEY,
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to create Mercado Libre preference');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating Mercado Libre preference:', error);
    throw error;
  }
};

/**
 * Handles Mercado Libre payment callback
 * @param paymentData - Payment data from Mercado Libre
 * @returns Promise<any> - Payment status
 */
export const handleMercadoLibreCallback = async (paymentData: any): Promise<any> => {
  try {
    const response = await fetch(
      'https://api.ubernet.example.com/payments/mercado-libre/callback',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to process Mercado Libre callback');
    }

    return await response.json();
  } catch (error) {
    console.error('Error processing Mercado Libre callback:', error);
    throw error;
  }
};

/**
 * Saves a payment method for future use
 * @param paymentMethod - Payment method details
 * @returns Promise<PaymentMethod> - Saved payment method
 */
export const savePaymentMethod = async (
  paymentMethod: Omit<PaymentMethod, 'id'>
): Promise<PaymentMethod> => {
  try {
    const response = await fetch('https://api.ubernet.example.com/payments/methods', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentMethod),
    });

    if (!response.ok) {
      throw new Error('Failed to save payment method');
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving payment method:', error);
    throw error;
  }
};

/**
 * Retrieves saved payment methods
 * @param userId - User ID
 * @returns Promise<PaymentMethod[]> - Array of payment methods
 */
export const getPaymentMethods = async (userId: string): Promise<PaymentMethod[]> => {
  try {
    const response = await fetch(`https://api.ubernet.example.com/payments/methods/${userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to retrieve payment methods');
    }

    return await response.json();
  } catch (error) {
    console.error('Error retrieving payment methods:', error);
    return [];
  }
};

/**
 * Deletes a saved payment method
 * @param paymentMethodId - Payment method ID
 * @returns Promise<boolean> - Success status
 */
export const deletePaymentMethod = async (paymentMethodId: string): Promise<boolean> => {
  try {
    const response = await fetch(
      `https://api.ubernet.example.com/payments/methods/${paymentMethodId}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Error deleting payment method:', error);
    return false;
  }
};

/**
 * Validates Stripe API configuration
 * @returns boolean - True if Stripe is configured
 */
export const isStripeConfigured = (): boolean => {
  return API_CONFIG.STRIPE_PUBLISHABLE_KEY !== 'YOUR_STRIPE_PUBLISHABLE_KEY_HERE';
};

/**
 * Validates Mercado Libre API configuration
 * @returns boolean - True if Mercado Libre is configured
 */
export const isMercadoLibreConfigured = (): boolean => {
  return API_CONFIG.MERCADO_LIBRE_PUBLIC_KEY !== 'YOUR_MERCADO_LIBRE_PUBLIC_KEY_HERE';
};

/**
 * Creates a payment record in database
 * @param paymentData - Payment data
 * @returns Promise<Payment> - Created payment record
 */
export const recordPayment = async (
  paymentData: Omit<Payment, 'id' | 'createdAt'>
): Promise<Payment> => {
  try {
    const response = await fetch('https://api.ubernet.example.com/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      throw new Error('Failed to record payment');
    }

    return await response.json();
  } catch (error) {
    console.error('Error recording payment:', error);
    throw error;
  }
};
