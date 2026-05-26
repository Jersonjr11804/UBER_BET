/**
 * Uber_bet - Google Maps Service
 * Feature: Google Places Autocomplete, Maps, Directions and Distance Matrix APIs
 * Branch: feature/google-maps
 * Commit: feat: integrate Google Maps APIs for location and routing
 */

import { API_CONFIG } from '../../constants';
import { Place, DirectionsResult, LatLng } from '../../types';

const GOOGLE_PLACES_API_BASE = 'https://maps.googleapis.com/maps/api/place';
const GOOGLE_DIRECTIONS_API_BASE = 'https://maps.googleapis.com/maps/api/directions/json';
const GOOGLE_DISTANCE_API_BASE = 'https://maps.googleapis.com/maps/api/distancematrix/json';

/**
 * Gets place predictions based on input
 * @param input - Search input string
 * @param sessionToken - Session token for request grouping (optional)
 * @returns Promise<Place[]> - Array of place predictions
 */
export const getPlacePredictions = async (
  input: string,
  sessionToken?: string
): Promise<Place[]> => {
  try {
    const params = new URLSearchParams({
      input,
      key: API_CONFIG.GOOGLE_PLACES_API_KEY,
      components: 'country:CO', // Restrict to Colombia for academic purposes
      sessiontoken: sessionToken || '',
    });

    const response = await fetch(
      `${GOOGLE_PLACES_API_BASE}/autocomplete/json?${params.toString()}`
    );
    const data = await response.json();

    if (data.predictions) {
      return data.predictions.map((prediction: any) => ({
        placeId: prediction.place_id,
        description: prediction.description,
        mainText: prediction.main_text,
        secondaryText: prediction.secondary_text,
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching place predictions:', error);
    return [];
  }
};

/**
 * Gets detailed information about a place
 * @param placeId - Google Place ID
 * @param sessionToken - Session token (optional)
 * @returns Promise - Place details with geometry
 */
export const getPlaceDetails = async (
  placeId: string,
  sessionToken?: string
): Promise<{ lat: number; lng: number; address: string } | null> => {
  try {
    const params = new URLSearchParams({
      place_id: placeId,
      key: API_CONFIG.GOOGLE_PLACES_API_KEY,
      fields: 'geometry,formatted_address',
      sessiontoken: sessionToken || '',
    });

    const response = await fetch(`${GOOGLE_PLACES_API_BASE}/details/json?${params.toString()}`);
    const data = await response.json();

    if (data.result && data.result.geometry) {
      return {
        lat: data.result.geometry.location.lat,
        lng: data.result.geometry.location.lng,
        address: data.result.formatted_address,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching place details:', error);
    return null;
  }
};

/**
 * Gets directions between two locations
 * @param origin - Origin coordinates
 * @param destination - Destination coordinates
 * @param mode - Travel mode (driving, walking, bicycling, transit)
 * @returns Promise<DirectionsResult | null> - Directions data
 */
export const getDirections = async (
  origin: LatLng,
  destination: LatLng,
  mode: string = 'driving'
): Promise<DirectionsResult | null> => {
  try {
    const originStr = `${origin.latitude},${origin.longitude}`;
    const destinationStr = `${destination.latitude},${destination.longitude}`;

    const params = new URLSearchParams({
      origin: originStr,
      destination: destinationStr,
      key: API_CONFIG.GOOGLE_MAPS_API_KEY,
      mode,
    });

    const response = await fetch(`${GOOGLE_DIRECTIONS_API_BASE}?${params.toString()}`);
    const data = await response.json();

    if (data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const leg = route.legs[0];

      return {
        distance: leg.distance,
        duration: leg.duration,
        polyline: route.overview_polyline.points,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching directions:', error);
    return null;
  }
};

/**
 * Gets distance and duration matrix between multiple origins and destinations
 * @param origins - Array of origin coordinates
 * @param destinations - Array of destination coordinates
 * @returns Promise - Distance matrix data
 */
export const getDistanceMatrix = async (
  origins: LatLng[],
  destinations: LatLng[]
): Promise<any> => {
  try {
    const originsStr = origins.map((o) => `${o.latitude},${o.longitude}`).join('|');
    const destinationsStr = destinations.map((d) => `${d.latitude},${d.longitude}`).join('|');

    const params = new URLSearchParams({
      origins: originsStr,
      destinations: destinationsStr,
      key: API_CONFIG.GOOGLE_MAPS_API_KEY,
      mode: 'driving',
    });

    const response = await fetch(`${GOOGLE_DISTANCE_API_BASE}?${params.toString()}`);
    const data = await response.json();

    return data;
  } catch (error) {
    console.error('Error fetching distance matrix:', error);
    return null;
  }
};

/**
 * Generates a session token for grouping place requests
 * @returns string - Session token
 */
export const generateSessionToken = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Geocodes a latitude/longitude to get address
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 * @returns Promise<string | null> - Address string
 */
export const geocodeCoordinates = async (
  latitude: number,
  longitude: number
): Promise<string | null> => {
  try {
    const params = new URLSearchParams({
      latlng: `${latitude},${longitude}`,
      key: API_CONFIG.GOOGLE_MAPS_API_KEY,
    });

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?${params.toString()}`
    );
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }
    return null;
  } catch (error) {
    console.error('Error geocoding coordinates:', error);
    return null;
  }
};

/**
 * Validates if API keys are configured
 * @returns boolean - True if API keys are set
 */
export const areGoogleApiKeysConfigured = (): boolean => {
  return (
    API_CONFIG.GOOGLE_PLACES_API_KEY !== 'YOUR_GOOGLE_PLACES_API_KEY_HERE' &&
    API_CONFIG.GOOGLE_MAPS_API_KEY !== 'YOUR_GOOGLE_MAPS_API_KEY_HERE'
  );
};
