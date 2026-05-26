/**
 * Uber_bet - Trip Request Screen
 * Feature: Request a new trip with location and vehicle selection
 * Branch: feature/trip-request
 * Commit: feat: create trip request screen with Google Maps integration
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { TextInputField, Button, LoadingIndicator, ErrorAlert, Dropdown } from '../../components/common';
import {
  getPlacePredictions,
  getPlaceDetails,
  getDirections,
  areGoogleApiKeysConfigured,
} from '../../services/google/mapsService';
import { calculateFare } from '../../utils/helpers';
import { useDebounce } from '../../hooks';
import { requestTrip } from '../../redux/slices/tripsSlice';
import { COLORS, DIMENSIONS, VEHICLE_CATEGORIES } from '../../constants';
import { RootStackParamList, Place, VehicleCategory } from '../../types';

type TripRequestScreenProps = NativeStackScreenProps<RootStackParamList, 'TripRequest'>;

/**
 * Trip Request Screen Component
 * Allows users to enter pickup and dropoff locations, select vehicle type
 */
const TripRequestScreen: React.FC<TripRequestScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const trips = useSelector((state: any) => state.trips);

  // State for locations
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategory | null>(null);

  // State for API suggestions
  const [pickupSuggestions, setPickupSuggestions] = useState<Place[]>([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState<Place[]>([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);

  // State for trip calculation
  const [estimatedFare, setEstimatedFare] = useState<number | null>(null);
  const [estimatedDuration, setEstimatedDuration] = useState<string>('');
  const [estimatedDistance, setEstimatedDistance] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');

  // Debounce location inputs for API calls
  const debouncedPickup = useDebounce(pickupLocation, 300);
  const debouncedDropoff = useDebounce(dropoffLocation, 300);

  // Google API configuration check
  useEffect(() => {
    if (!areGoogleApiKeysConfigured()) {
      setErrorAlert(
        'Google Maps API keys are not configured. Please add them to the constants file.'
      );
    }
  }, []);

  // Fetch pickup location suggestions
  useEffect(() => {
    if (debouncedPickup.length > 2) {
      fetchPickupSuggestions();
    } else {
      setPickupSuggestions([]);
    }
  }, [debouncedPickup]);

  // Fetch dropoff location suggestions
  useEffect(() => {
    if (debouncedDropoff.length > 2) {
      fetchDropoffSuggestions();
    } else {
      setDropoffSuggestions([]);
    }
  }, [debouncedDropoff]);

  const fetchPickupSuggestions = async () => {
    try {
      const suggestions = await getPlacePredictions(pickupLocation);
      setPickupSuggestions(suggestions);
    } catch (error) {
      console.error('Error fetching pickup suggestions:', error);
    }
  };

  const fetchDropoffSuggestions = async () => {
    try {
      const suggestions = await getPlacePredictions(dropoffLocation);
      setDropoffSuggestions(suggestions);
    } catch (error) {
      console.error('Error fetching dropoff suggestions:', error);
    }
  };

  const handleSelectPickup = async (place: Place) => {
    setPickupLocation(place.description);
    setShowPickupSuggestions(false);
    setPickupSuggestions([]);

    // Calculate route if dropoff is also set
    if (dropoffLocation) {
      await calculateRoute(place, dropoffLocation);
    }
  };

  const handleSelectDropoff = async (place: Place) => {
    setDropoffLocation(place.description);
    setShowDropoffSuggestions(false);
    setDropoffSuggestions([]);

    // Calculate route if pickup is also set
    if (pickupLocation) {
      await calculateRoute(pickupLocation, place);
    }
  };

  const calculateRoute = async (pickupPlace: string | Place, dropoffPlace: string | Place) => {
    setLoading(true);
    try {
      // Get coordinates for pickup location
      const pickupCoords =
        typeof pickupPlace === 'string'
          ? await getPlaceDetails(pickupPlace)
          : await getPlaceDetails(pickupPlace.placeId);

      // Get coordinates for dropoff location
      const dropoffCoords =
        typeof dropoffPlace === 'string'
          ? await getPlaceDetails(dropoffPlace)
          : await getPlaceDetails(dropoffPlace.placeId);

      if (pickupCoords && dropoffCoords) {
        // Get directions
        const directions = await getDirections(
          { latitude: pickupCoords.lat, longitude: pickupCoords.lng },
          { latitude: dropoffCoords.lat, longitude: dropoffCoords.lng }
        );

        if (directions) {
          const distanceKm = directions.distance.value / 1000;
          const durationMinutes = Math.ceil(directions.duration.value / 60);
          setEstimatedDistance(`${distanceKm.toFixed(1)} km`);
          setEstimatedDuration(`${durationMinutes} min`);

          // Calculate fare
          if (selectedVehicle) {
            const fare = calculateFare(distanceKm, selectedVehicle);
            setEstimatedFare(fare);
          }
        }
      }
    } catch (error) {
      console.error('Error calculating route:', error);
      setErrorAlert('Failed to calculate route. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVehicleSelect = (vehicleId: string) => {
    const vehicle = Object.values(VEHICLE_CATEGORIES).find((v) => v.id === vehicleId);
    if (vehicle) {
      setSelectedVehicle(vehicle);
      // Recalculate fare with new vehicle
      if (estimatedDistance) {
        const distanceKm = parseFloat(estimatedDistance);
        const fare = calculateFare(distanceKm, vehicle);
        setEstimatedFare(fare);
      }
    }
  };

  const handleRequestTrip = async () => {
    if (!pickupLocation || !dropoffLocation || !selectedVehicle) {
      setErrorAlert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Dispatch trip request action
      const tripData = {
        passengerId: 'current_user_id', // This should come from auth state
        pickupLocation: { latitude: 0, longitude: 0, address: pickupLocation },
        dropoffLocation: { latitude: 0, longitude: 0, address: dropoffLocation },
        vehicleCategory: selectedVehicle.id as 'economico' | 'xl' | 'premium',
        estimatedFare: estimatedFare || 0,
        distance: parseFloat(estimatedDistance) || 0,
        duration: parseInt(estimatedDuration) * 60 || 0,
      };

      // In a real app, we would dispatch requestTrip(tripData)
      // For now, navigate to tracking screen
      navigation.navigate('Tracking', { tripId: 'trip_123' });
    } catch (error) {
      setErrorAlert('Failed to request trip. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Request a Ride</Text>
        </View>

        {/* Location Input Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Locations</Text>

          {/* Pickup Location */}
          <View>
            <TextInputField
              label="Pickup Location"
              placeholder="Where from?"
              value={pickupLocation}
              onChangeText={setPickupLocation}
              required
            />
            {showPickupSuggestions && pickupSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                <FlatList
                  data={pickupSuggestions}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.suggestionItem}
                      onPress={() => handleSelectPickup(item)}
                    >
                      <Text style={styles.suggestionMain}>{item.mainText}</Text>
                      {item.secondaryText && (
                        <Text style={styles.suggestionSecondary}>{item.secondaryText}</Text>
                      )}
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.placeId}
                  scrollEnabled={false}
                />
              </View>
            )}
          </View>

          {/* Dropoff Location */}
          <View>
            <TextInputField
              label="Dropoff Location"
              placeholder="Where to?"
              value={dropoffLocation}
              onChangeText={setDropoffLocation}
              required
            />
            {showDropoffSuggestions && dropoffSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                <FlatList
                  data={dropoffSuggestions}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.suggestionItem}
                      onPress={() => handleSelectDropoff(item)}
                    >
                      <Text style={styles.suggestionMain}>{item.mainText}</Text>
                      {item.secondaryText && (
                        <Text style={styles.suggestionSecondary}>{item.secondaryText}</Text>
                      )}
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.placeId}
                  scrollEnabled={false}
                />
              </View>
            )}
          </View>
        </View>

        {/* Vehicle Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Type</Text>
          <View style={styles.vehiclesContainer}>
            {Object.values(VEHICLE_CATEGORIES).map((vehicle) => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicle?.id === vehicle.id && styles.vehicleOptionSelected,
                ]}
                onPress={() => handleVehicleSelect(vehicle.id)}
              >
                <Text style={styles.vehicleOptionName}>{vehicle.name}</Text>
                <Text style={styles.vehicleOptionPrice}>
                  ${vehicle.pricePerKm.toFixed(2)}/km
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Route Summary */}
        {estimatedFare !== null && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Estimated Fare</Text>
            <View style={styles.fareCard}>
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Distance:</Text>
                <Text style={styles.fareValue}>{estimatedDistance}</Text>
              </View>
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Duration:</Text>
                <Text style={styles.fareValue}>{estimatedDuration}</Text>
              </View>
              <View style={[styles.fareRow, styles.totalFareRow]}>
                <Text style={styles.totalFareLabel}>Total Fare:</Text>
                <Text style={styles.totalFareValue}>${estimatedFare.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Request Button */}
        <View style={styles.actionSection}>
          <Button
            title="Request Ride"
            onPress={handleRequestTrip}
            loading={loading}
            disabled={loading || !pickupLocation || !dropoffLocation || !selectedVehicle}
            size="large"
          />
        </View>
      </ScrollView>

      <ErrorAlert
        visible={!!errorAlert}
        message={errorAlert}
        onDismiss={() => setErrorAlert('')}
        type="error"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    backgroundColor: COLORS.PRIMARY,
  },
  backButton: {
    color: COLORS.SECONDARY,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.SECONDARY,
  },
  section: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  suggestionsContainer: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    marginTop: -12,
    marginHorizontal: 0,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: COLORS.BORDER,
    maxHeight: 200,
  },
  suggestionItem: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  suggestionMain: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.TEXT_PRIMARY,
  },
  suggestionSecondary: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 4,
  },
  vehiclesContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  vehicleOption: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    alignItems: 'center',
  },
  vehicleOptionSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY,
  },
  vehicleOptionName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  vehicleOptionPrice: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
  fareCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.SUCCESS,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalFareRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
    marginBottom: 0,
  },
  fareLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
  },
  fareValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  totalFareLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
  },
  totalFareValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.SUCCESS,
  },
  actionSection: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
  },
});

export default TripRequestScreen;
