/**
 * Uber_bet - Button Component
 * Feature: Reusable button component
 * Branch: feature/common-components
 * Commit: feat: create reusable button component
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { COLORS, DIMENSIONS } from '../../constants';

interface ButtonProps {
  onPress: () => void;
  title: string;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

/**
 * Reusable Button Component
 * Supports multiple variants and sizes with loading state
 */
const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  style,
}) => {
  const isDisabled = disabled || loading;

  const getBackgroundColor = (): string => {
    if (isDisabled) return COLORS.DISABLED;
    if (variant === 'primary') return COLORS.PRIMARY;
    if (variant === 'secondary') return COLORS.SECONDARY;
    if (variant === 'danger') return COLORS.ERROR;
    return COLORS.PRIMARY;
  };

  const getTextColor = (): string => {
    if (variant === 'secondary') return COLORS.PRIMARY;
    return COLORS.SECONDARY;
  };

  const getHeight = (): number => {
    if (size === 'small') return 36;
    if (size === 'large') return 56;
    return DIMENSIONS.BUTTON_HEIGHT;
  };

  const containerStyle: ViewStyle = {
    height: getHeight(),
    backgroundColor: getBackgroundColor(),
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: isDisabled ? 0.6 : 1,
  };

  const textStyle: TextStyle = {
    color: getTextColor(),
    fontSize: 16,
    fontWeight: '600',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={[containerStyle, style]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <Text style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({});

export default Button;
