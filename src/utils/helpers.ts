/**
 * Uber_bet - Helper Utilities
 * Feature: General utility functions
 * Branch: feature/helpers
 * Commit: feat: add helper utilities for common operations
 */

import { LatLng, VehicleCategory } from '../types';

/**
 * Calculates the distance between two coordinates using Haversine formula
 * @param lat1 - Latitude of first point
 * @param lon1 - Longitude of first point
 * @param lat2 - Latitude of second point
 * @param lon2 - Longitude of second point
 * @returns number - Distance in kilometers
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Calculates estimated fare based on distance and vehicle category
 * @param distance - Distance in kilometers
 * @param category - Vehicle category object
 * @returns number - Estimated fare
 */
export const calculateFare = (distance: number, category: VehicleCategory): number => {
  const fare = category.baseFare + distance * category.pricePerKm;
  return Math.round(fare * 100) / 100; // Round to 2 decimal places
};

/**
 * Formats currency amount to string
 * @param amount - Numeric amount
 * @param currency - Currency code (default: USD)
 * @returns string - Formatted currency string
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  const symbols: Record<string, string> = {
    USD: '$',
    COP: '$',
    EUR: '€',
  };
  const symbol = symbols[currency] || currency;
  return `${symbol} ${amount.toFixed(2)}`;
};

/**
 * Formats date to readable string format
 * @param date - Date object or string
 * @returns string - Formatted date (e.g., "Jan 15, 2024 at 10:30 AM")
 */
export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formats time in seconds to readable duration
 * @param seconds - Number of seconds
 * @returns string - Formatted time (e.g., "15 min" or "1h 30min")
 */
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}h ${remainingMinutes}min`;
  }
  return `${minutes} min`;
};

/**
 * Calculates bearing between two points (in degrees)
 * @param lat1 - Starting latitude
 * @param lon1 - Starting longitude
 * @param lat2 - Ending latitude
 * @param lon2 - Ending longitude
 * @returns number - Bearing in degrees (0-360)
 */
export const calculateBearing = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const lat1Rad = lat1 * (Math.PI / 180);
  const lat2Rad = lat2 * (Math.PI / 180);

  const y = Math.sin(dLon) * Math.cos(lat2Rad);
  const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);

  let bearing = Math.atan2(y, x) * (180 / Math.PI);
  bearing = (bearing + 360) % 360;
  return bearing;
};

/**
 * Generates a unique ID for new records
 * @returns string - Unique ID
 */
export const generateUniqueId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Debounces function execution
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns function - Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(func: T, wait: number): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Extracts lat/lng from polyline string (simplified version)
 * @param polyline - Encoded polyline string
 * @returns LatLng[] - Array of coordinates
 */
export const decodePolyline = (polyline: string): LatLng[] => {
  // This is a simplified implementation
  // For production, use a proper polyline decoding library
  const coords: LatLng[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < polyline.length) {
    let result = 0;
    let shift = 0;
    let b;

    do {
      b = polyline.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);

    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    result = 0;
    shift = 0;

    do {
      b = polyline.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);

    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    coords.push({
      latitude: lat / 1e5,
      longitude: lng / 1e5,
    });
  }

  return coords;
};

/**
 * Checks if two locations are approximately the same
 * @param loc1 - First location
 * @param loc2 - Second location
 * @param tolerance - Tolerance in kilometers (default: 0.1)
 * @returns boolean - True if locations are within tolerance
 */
export const isSameLocation = (loc1: LatLng, loc2: LatLng, tolerance: number = 0.1): boolean => {
  const distance = calculateDistance(
    loc1.latitude,
    loc1.longitude,
    loc2.latitude,
    loc2.longitude
  );
  return distance <= tolerance;
};
