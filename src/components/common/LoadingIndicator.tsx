/**
 * Uber_bet - Loading Indicator Component
 * Feature: Reusable loading spinner
 * Branch: feature/common-components
 * Commit: feat: create reusable loading indicator component
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal, Text } from 'react-native';
import { COLORS } from '../../constants';

interface LoadingIndicatorProps {
  visible: boolean;
  message?: string;
}

/**
 * Reusable Loading Indicator Component
 * Displays a full-screen loading overlay with spinner
 */
const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ visible, message }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color={COLORS.PRIMARY} />
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
});

export default LoadingIndicator;
