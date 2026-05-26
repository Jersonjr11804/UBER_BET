/**
 * Uber_bet - Trip History Screen
 * Feature: Display user's past trips
 * Branch: feature/trip-history
 * Commit: feat: create trip history screen with trip list rendering
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { ErrorAlert } from '../../components/common';
import { fetchTrips } from '../../redux/slices/tripsSlice';
import { formatDate, formatCurrency } from '../../utils/helpers';
import { COLORS, DIMENSIONS } from '../../constants';
import { RootStackParamList, TripHistoryItem } from '../../types';

type TripsHistoryScreenProps = NativeStackScreenProps<RootStackParamList, 'TripsHistory'>;

/**
 * Trip History Screen Component
 * Displays list of past trips with fare and date information
 */
const TripsHistoryScreen: React.FC<TripsHistoryScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const trips = useSelector((state: any) => state.trips);
  const auth = useSelector((state: any) => state.auth);

  const [loading, setLoading] = useState(true);
  const [errorAlert, setErrorAlert] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Mock trip history data
  const [tripHistory, setTripHistory] = useState<TripHistoryItem[]>([
    {
      id: '1',
      destinationAddress: '456 Oak Avenue, Downtown',
      date: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      fare: 15.80,
      distance: 4.2,
    },
    {
      id: '2',
      destinationAddress: '789 Pine Street, Midtown',
      date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
      fare: 22.50,
      distance: 6.1,
    },
    {
      id: '3',
      destinationAddress: '321 Elm Road, Uptown',
      date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      fare: 18.75,
      distance: 5.3,
    },
    {
      id: '4',
      destinationAddress: '654 Maple Drive, Westside',
      date: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
      fare: 25.00,
      distance: 7.2,
    },
  ]);

  // Load trips on component mount
  useEffect(() => {
    loadTripHistory();
  }, []);

  const loadTripHistory = async () => {
    setLoading(true);
    try {
      if (auth.user?.id) {
        // In a real app, this would fetch from backend
        // dispatch(fetchTrips(auth.user.id));
        // For now, we're using mock data
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load trip history';
      setErrorAlert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTripHistory();
    setRefreshing(false);
  };

  const handleTripPress = (tripId: string) => {
    // Navigate to trip details screen (could be added later)
    console.log('Trip pressed:', tripId);
  };

  const renderTripItem = ({ item }: { item: TripHistoryItem }) => (
    <TouchableOpacity
      style={styles.tripCard}
      onPress={() => handleTripPress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.tripCardLeft}>
        <View style={styles.tripIcon}>
          <Text style={styles.tripIconText}>🚗</Text>
        </View>
        <View style={styles.tripInfo}>
          <Text style={styles.tripDestination} numberOfLines={1}>
            {item.destinationAddress}
          </Text>
          <Text style={styles.tripDate}>{formatDate(item.date)}</Text>
          <Text style={styles.tripDistance}>{item.distance.toFixed(1)} km</Text>
        </View>
      </View>
      <View style={styles.tripCardRight}>
        <Text style={styles.tripFare}>{formatCurrency(item.fare)}</Text>
        <View style={styles.chevron}>
          <Text style={styles.chevronIcon}>›</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>🚕</Text>
      <Text style={styles.emptyStateTitle}>No Trips Yet</Text>
      <Text style={styles.emptyStateMessage}>
        Your completed trips will appear here
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.PRIMARY} />
          <Text style={styles.loadingText}>Loading trip history...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Trip History</Text>
        <TouchableOpacity onPress={handleRefresh} disabled={refreshing}>
          <Text style={styles.refreshButton}>🔄</Text>
        </TouchableOpacity>
      </View>

      {/* Trips List */}
      {tripHistory.length > 0 ? (
        <FlatList
          data={tripHistory}
          renderItem={renderTripItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          onEndReachedThreshold={0.1}
          scrollEnabled={true}
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.emptyContainer}
          refreshControl={null}
        >
          {renderEmptyState()}
        </ScrollView>
      )}

      {/* Summary Card */}
      {tripHistory.length > 0 && (
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Trips</Text>
              <Text style={styles.summaryValue}>{tripHistory.length}</Text>
            </View>
            <View style={styles.summarySeparator} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Distance</Text>
              <Text style={styles.summaryValue}>
                {tripHistory.reduce((sum, trip) => sum + trip.distance, 0).toFixed(1)} km
              </Text>
            </View>
            <View style={styles.summarySeparator} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Spent</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(
                  tripHistory.reduce((sum, trip) => sum + trip.fare, 0)
                )}
              </Text>
            </View>
          </View>
        </View>
      )}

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    backgroundColor: COLORS.PRIMARY,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.SECONDARY,
  },
  refreshButton: {
    fontSize: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
  },
  listContainer: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 8,
  },
  emptyStateMessage: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
  },
  tripCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
    marginBottom: 12,
  },
  tripCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tripIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tripIconText: {
    fontSize: 24,
  },
  tripInfo: {
    flex: 1,
  },
  tripDestination: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  tripDate: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 2,
  },
  tripDistance: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
  tripCardRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  tripFare: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.SUCCESS,
    marginBottom: 4,
  },
  chevron: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronIcon: {
    fontSize: 20,
    color: COLORS.TEXT_SECONDARY,
  },
  summarySection: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    paddingBottom: 24,
  },
  summaryCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    flexDirection: 'row',
    padding: DIMENSIONS.PADDING,
  },
  summaryItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 6,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
  },
  summarySeparator: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.BORDER,
  },
});

export default TripsHistoryScreen;
