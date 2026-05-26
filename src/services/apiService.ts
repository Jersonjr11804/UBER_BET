/**
 * Uber_bet - API Service Base
 * Feature: HTTP client for API requests
 * Branch: feature/api-service
 * Commit: feat: create base API service for HTTP requests
 */

import { getAuthTokens } from '../utils/storage';
import { API_ENDPOINTS } from '../constants';

interface FetchOptions extends RequestInit {
  data?: any;
}

/**
 * API Service class
 * Handles all HTTP requests with automatic token management
 */
class ApiService {
  private baseURL = API_ENDPOINTS.BASE_URL;
  private defaultHeaders = {
    'Content-Type': 'application/json',
  };

  /**
   * Internal fetch wrapper
   */
  private async fetch(url: string, options: FetchOptions = {}) {
    const { data, ...fetchOptions } = options;

    try {
      // Get auth token
      const { token } = await getAuthTokens();
      const headers: HeadersInit = {
        ...this.defaultHeaders,
        ...fetchOptions.headers,
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.baseURL}${url}`, {
        ...fetchOptions,
        headers,
        body: data ? JSON.stringify(data) : undefined,
      });

      // Handle unauthorized
      if (response.status === 401) {
        console.error('Unauthorized access - please login again');
      }

      return response;
    } catch (error) {
      console.error('Fetch error:', error);
      throw error;
    }
  }

  /**
   * GET request
   */
  async get<T>(url: string, options?: FetchOptions): Promise<T> {
    const response = await this.fetch(url, { ...options, method: 'GET' });
    return response.json();
  }

  /**
   * POST request
   */
  async post<T>(url: string, data?: any, options?: FetchOptions): Promise<T> {
    const response = await this.fetch(url, { ...options, method: 'POST', data });
    return response.json();
  }

  /**
   * PUT request
   */
  async put<T>(url: string, data?: any, options?: FetchOptions): Promise<T> {
    const response = await this.fetch(url, { ...options, method: 'PUT', data });
    return response.json();
  }

  /**
   * DELETE request
   */
  async delete<T>(url: string, options?: FetchOptions): Promise<T> {
    const response = await this.fetch(url, { ...options, method: 'DELETE' });
    return response.json();
  }

  /**
   * PATCH request
   */
  async patch<T>(url: string, data?: any, options?: FetchOptions): Promise<T> {
    const response = await this.fetch(url, { ...options, method: 'PATCH', data });
    return response.json();
  }
}

export default new ApiService();
