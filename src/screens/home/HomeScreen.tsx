/**
 * Uber_bet - Home Screen
 * Feature: Main dashboard screen
 * Branch: feature/home-screen
 * Commit: feat: create main home dashboard screen
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '../../components/common';
import { COLORS, DIMENSIONS, VEHICLE_CATEGORIES } from '../../constants';
import { RootStackParamList } from '../../types';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * Home Screen Component
 * Displays main dashboard with trip request and vehicle categories
 */
const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('economico');

  const handleRequestTrip = () => {
    navigation.navigate('TripRequest');
  };

  const renderVehicleCard = (category: any) => (
    <TouchableOpacity
      key={category.id}
      style={[
        styles.vehicleCard,
        selectedCategory === category.id && styles.vehicleCardSelected,
      ]}
      onPress={() => setSelectedCategory(category.id)}
    >
      <Text style={styles.vehicleIcon}>{category.icon}</Text>
      <Text style={styles.vehicleName}>{category.name}</Text>
      <Text style={styles.vehiclePrice}>
        ${category.pricePerKm.toFixed(2)}/km
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Where to?</Text>
          <Text style={styles.subtitle}>Select your destination and vehicle type</Text>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapPlaceholderText}>🗺️ Map Preview</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Google Maps integration ready for your API keys
          </Text>
        </View>

        {/* Vehicle Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Vehicle Type</Text>
          <View style={styles.vehiclesGrid}>
            {Object.values(VEHICLE_CATEGORIES).map(renderVehicleCard)}
          </View>
        </View>

        {/* Quick Info */}
        <View style={styles.section}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Ride Information</Text>
            <Text style={styles.infoText}>• Base Fare: Included in calculation</Text>
            <Text style={styles.infoText}>• Price per km: Shown above</Text>
            <Text style={styles.infoText}>• Estimated fare: Calculated after route</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title="Request Ride"
            onPress={handleRequestTrip}
            size="large"
            style={styles.button}
          />
          <Button
            title="View History"
            onPress={() => navigation.navigate('TripsHistory')}
            variant="secondary"
            size="large"
            style={styles.button}
          />
        </View>
      </ScrollView>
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
    paddingVertical: 24,
    backgroundColor: COLORS.PRIMARY,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.SECONDARY,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.SECONDARY,
    opacity: 0.8,
  },
  mapPlaceholder: {
    marginHorizontal: DIMENSIONS.PADDING,
    marginTop: 16,
    marginBottom: 24,
    height: 200,
    backgroundColor: COLORS.BORDER,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 24,
    marginBottom: 8,
  },
  mapPlaceholderSubtext: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: DIMENSIONS.PADDING,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  vehiclesGrid: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  vehicleCard: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    alignItems: 'center',
  },
  vehicleCardSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY,
  },
  vehicleIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  vehicleName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  vehiclePrice: {
    fontSize: 11,
    color: COLORS.TEXT_SECONDARY,
  },
  infoCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.INFO,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 6,
    lineHeight: 18,
  },
  actionButtons: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    gap: 12,
  },
  button: {
    marginHorizontal: 0,
  },
});

export default HomeScreen;
