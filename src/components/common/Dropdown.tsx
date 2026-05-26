/**
 * Uber_bet - Dropdown/Picker Component
 * Feature: Reusable dropdown selector
 * Branch: feature/common-components
 * Commit: feat: create reusable dropdown component
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { COLORS, DIMENSIONS } from '../../constants';

export interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  label?: string;
  options: DropdownOption[];
  selectedValue?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  containerStyle?: ViewStyle;
}

/**
 * Reusable Dropdown Component
 * Displays modal with options for selection
 */
const Dropdown: React.FC<DropdownProps> = ({
  label,
  options,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
  error,
  required = false,
  containerStyle,
}) => {
  const [visible, setVisible] = useState(false);

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  const renderItem = ({ item }: { item: DropdownOption }) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => {
        onValueChange(item.value);
        setVisible(false);
      }}
    >
      <Text style={styles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={styles.label}>
          {label} {required && <Text style={styles.required}>*</Text>}
        </Text>
      )}

      <TouchableOpacity
        style={[styles.dropdownButton, error && styles.errorBorder]}
        onPress={() => setVisible(true)}
      >
        <Text style={[styles.buttonText, !selectedOption && styles.placeholder]}>
          {selectedOption?.label || placeholder}
        </Text>
      </TouchableOpacity>

      {error && <Text style={styles.error}>{error}</Text>}

      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label || 'Select'}</Text>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              renderItem={renderItem}
              keyExtractor={(item) => item.value}
              scrollEnabled={options.length > 5}
            />
          </View>
        </View>
      </Modal>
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
  dropdownButton: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    minHeight: DIMENSIONS.BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  errorBorder: {
    borderColor: COLORS.ERROR,
  },
  buttonText: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
  placeholder: {
    color: COLORS.TEXT_SECONDARY,
  },
  error: {
    fontSize: 12,
    color: COLORS.ERROR,
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.SECONDARY,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingTop: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  closeButton: {
    fontSize: 24,
    color: COLORS.TEXT_SECONDARY,
  },
  optionItem: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
});

export default Dropdown;
