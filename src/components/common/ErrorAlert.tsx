/**
 * Uber_bet - Error Alert Component
 * Feature: Reusable error/alert display
 * Branch: feature/common-components
 * Commit: feat: create reusable error alert component
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { COLORS, DIMENSIONS } from '../../constants';

interface ErrorAlertProps {
  message: string;
  visible: boolean;
  onDismiss?: () => void;
  type?: 'error' | 'success' | 'warning' | 'info';
  duration?: number; // Auto-dismiss after duration (ms), 0 = no auto-dismiss
}

/**
 * Reusable Error/Alert Component
 * Displays alert with auto-dismiss option
 */
const ErrorAlert: React.FC<ErrorAlertProps> = ({
  message,
  visible,
  onDismiss,
  type = 'error',
  duration = 5000,
}) => {
  const [displayAlert, setDisplayAlert] = useState(visible);
  const translateY = new Animated.Value(-100);

  useEffect(() => {
    if (visible) {
      setDisplayAlert(true);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();

      if (duration > 0) {
        const timer = setTimeout(() => {
          handleDismiss();
        }, duration);

        return () => clearTimeout(timer);
      }
    }
  }, [visible]);

  const handleDismiss = () => {
    Animated.timing(translateY, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setDisplayAlert(false);
      onDismiss?.();
    });
  };

  if (!displayAlert) return null;

  const getBackgroundColor = (): string => {
    if (type === 'error') return COLORS.ERROR;
    if (type === 'success') return COLORS.SUCCESS;
    if (type === 'warning') return COLORS.WARNING;
    return COLORS.INFO;
  };

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor(), transform: [{ translateY }] },
      ]}
    >
      <View style={styles.content}>
        <Text style={styles.message} numberOfLines={3}>
          {message}
        </Text>
        <TouchableOpacity onPress={handleDismiss}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 16,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingBottom: 12,
    zIndex: 1000,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: COLORS.SECONDARY,
    marginRight: 8,
  },
  closeButton: {
    fontSize: 20,
    color: COLORS.SECONDARY,
    marginTop: 2,
  },
});

export default ErrorAlert;
