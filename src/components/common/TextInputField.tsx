/**
 * Uber_bet - Text Input Component
 * Feature: Reusable text input field
 * Branch: feature/common-components
 * Commit: feat: create reusable text input component with validation
 */

import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { COLORS, DIMENSIONS } from '../../constants';

interface TextInputFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  containerStyle?: ViewStyle;
  required?: boolean;
}

/**
 * Reusable Text Input Component
 * Displays label, input field, validation error and hint text
 */
const TextInputField: React.FC<TextInputFieldProps> = ({
  label,
  error,
  hint,
  containerStyle,
  required = false,
  value,
  onChangeText,
  placeholder,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error ? COLORS.ERROR : isFocused ? COLORS.PRIMARY : COLORS.BORDER;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={styles.label}>
          {label} {required && <Text style={styles.required}>*</Text>}
        </Text>
      )}

      <TextInput
        style={[styles.input, { borderColor }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.TEXT_SECONDARY}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />

      {error && <Text style={styles.error}>{error}</Text>}
      {!error && hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: DIMENSIONS.MARGIN,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 8,
  },
  required: {
    color: COLORS.ERROR,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
    minHeight: DIMENSIONS.BUTTON_HEIGHT,
  },
  error: {
    fontSize: 12,
    color: COLORS.ERROR,
    marginTop: 6,
  },
  hint: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 6,
  },
});

export default TextInputField;
