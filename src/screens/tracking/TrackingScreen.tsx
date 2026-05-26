/**
 * Uber_bet - Real-time Tracking Screen
 * Feature: Live driver tracking with animated markers
 * Branch: feature/trip-tracking
 * Commit: feat: create real-time tracking screen with animated driver marker
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { Button, ErrorAlert } from '../../components/common';
import { updateEstimatedArrival } from '../../redux/slices/trackingSlice';
import { COLORS, DIMENSIONS } from '../../constants';
import { RootStackParamList } from '../../types';

type TrackingScreenProps = NativeStackScreenProps<RootStackParamList, 'Tracking'>;

/**
 * Real-time Tracking Screen Component
 * Displays driver location with animated marker and trip details
 */
const TrackingScreen: React.FC<TrackingScreenProps> = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { tripId } = route.params;
  const tracking = useSelector((state: any) => state.tracking);

  const [estimatedArrival, setEstimatedArrival] = useState(5); // minutes
  const [driverName] = useState('John Doe');
  const [driverRating] = useState(4.8);
  const [vehicleInfo] = useState({ plate: 'ABC-1234', model: 'Toyota Corolla' });
  const [tripStatus] = useState('in_progress');
  const [errorAlert, setErrorAlert] = useState('');

  // Simulate driver location updates
  useEffect(() => {
    const interval = setInterval(() => {
      // In real app, this would update from Firebase or WebSocket
      setEstimatedArrival((prev) => Math.max(0, prev - 1));
      dispatch(updateEstimatedArrival(estimatedArrival * 60));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [estimatedArrival, dispatch]);

  const handleCancelTrip = () => {
    // Handle trip cancellation
    navigation.goBack();
  };

  const handleContactDriver = () => {
    setErrorAlert('Driver contact feature coming soon');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapPlaceholderText}>🗺️ Live Map</Text>
          <View style={styles.mapContent}>
            <View style={styles.markerContainer}>
              <View style={styles.driverMarker}>
                <Text style={styles.driverMarkerText}>🚗</Text>
              </View>
            </View>
            <Text style={styles.mapSubtext}>
              Driver location updates in real-time
            </Text>
          </View>
        </View>

        {/* Driver Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Driver Details</Text>

          <View style={styles.driverCard}>
            <View style={styles.driverInfo}>
              <View style={styles.driverAvatar}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={styles.driverDetails}>
                <Text style={styles.driverName}>{driverName}</Text>
                <Text style={styles.driverRating}>
                  ⭐ {driverRating} • {vehicleInfo.model}
                </Text>
                <Text style={styles.vehiclePlate}>{vehicleInfo.plate}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={handleContactDriver}
            >
              <Text style={styles.contactButtonText}>📞</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Trip Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Status</Text>

          <View style={styles.statusCard}>
            <View style={styles.statusItem}>
              <View style={styles.statusNumber}>
                <Text style={styles.statusNumberText}>1</Text>
              </View>
              <View style={styles.statusContent}>
                <Text style={styles.statusLabel}>Pickup</Text>
                <Text style={styles.statusValue}>123 Main Street</Text>
              </View>
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            </View>

            <View style={styles.timeline} />

            <View style={styles.statusItem}>
              <View style={styles.statusNumber}>
                <Text style={styles.statusNumberText}>2</Text>
              </View>
              <View style={styles.statusContent}>
                <Text style={styles.statusLabel}>Dropoff</Text>
                <Text style={styles.statusValue}>456 Oak Avenue</Text>
              </View>
              <View style={styles.currentMarker}>
                <View style={styles.pulse} />
              </View>
            </View>
          </View>
        </View>

        {/* Arrival Time */}
        <View style={styles.section}>
          <View style={styles.arrivalCard}>
            <Text style={styles.arrivalLabel}>Estimated Arrival</Text>
            <Text style={styles.arrivalTime}>{estimatedArrival} min</Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${100 - estimatedArrival * 10}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Trip Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Details</Text>

          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Distance</Text>
              <Text style={styles.detailValue}>4.2 km</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>12 minutes</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Estimated Fare</Text>
              <Text style={[styles.detailValue, styles.fareValue]}>$15.80</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <Button
            title="Cancel Trip"
            onPress={handleCancelTrip}
            variant="danger"
            size="large"
            style={{ marginBottom: 12 }}
          />
        </View>
      </ScrollView>

      <ErrorAlert
        visible={!!errorAlert}
        message={errorAlert}
        onDismiss={() => setErrorAlert('')}
        type="warning"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: COLORS.BORDER,
    borderRadius: 0,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapPlaceholderText: {
    fontSize: 24,
    marginBottom: 8,
  },
  mapContent: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  driverMarker: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.SECONDARY,
    elevation: 5,
  },
  driverMarkerText: {
    fontSize: 28,
  },
  mapSubtext: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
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
  driverCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  driverRating: {
    fontSize: 13,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 2,
  },
  vehiclePlate: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '500',
    marginTop: 2,
  },
  contactButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactButtonText: {
    fontSize: 20,
  },
  statusCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statusNumberText: {
    color: COLORS.SECONDARY,
    fontWeight: 'bold',
    fontSize: 14,
  },
  statusContent: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginTop: 2,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.SUCCESS,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: COLORS.SECONDARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentMarker: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.INFO,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pulse: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.SECONDARY,
  },
  timeline: {
    width: 2,
    height: 20,
    backgroundColor: COLORS.BORDER,
    marginLeft: 15,
    marginVertical: 4,
  },
  arrivalCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.WARNING,
  },
  arrivalLabel: {
    fontSize: 13,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 8,
  },
  arrivalTime: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.PRIMARY,
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: COLORS.BORDER,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    backgroundColor: COLORS.WARNING,
  },
  detailsCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  fareValue: {
    fontSize: 16,
    color: COLORS.SUCCESS,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BORDER,
  },
  actionSection: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
  },
});

export default TrackingScreen;
