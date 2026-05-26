/**
 * Uber_bet - Registration Form Component
 * Feature: Complete registration form with validation
 * Branch: feature/registration-form
 * Commit: feat: create registration form with comprehensive validation
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { Button, TextInputField, Dropdown, DropdownOption } from '../common';
import PhotoPicker from './PhotoPicker';
import { validateRegistrationForm } from '../../utils/validators';
import { GENDER_OPTIONS, LANGUAGES, DIMENSIONS, COLORS } from '../../constants';
import { User } from '../../types';

interface RegistrationFormProps {
  onSubmit: (data: Partial<User> & { password: string; photoUri?: string }) => Promise<void>;
  loading?: boolean;
  error?: string;
}

/**
 * Registration Form Component
 * Validates all fields before submission
 */
const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit, loading = false, error }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    gender: '',
    language: 'en',
    password: '',
    confirmPassword: '',
    photoUri: '',
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handlePhotoSelect = (photoUri: string) => {
    setFormData((prev) => ({
      ...prev,
      photoUri,
    }));
  };

  const handleSubmit = async () => {
    // Validate form
    const validation = validateRegistrationForm({
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      gender: formData.gender,
      language: formData.language,
    });

    // Validate passwords
    const newErrors = { ...validation.errors };
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!validation.isValid || Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      return;
    }

    // Submit form
    try {
      await onSubmit({
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        gender: formData.gender as 'male' | 'female' | 'other',
        language: formData.language as 'es' | 'en',
        photoUrl: formData.photoUri,
        password: formData.password,
      });
    } catch (err) {
      console.error('Form submission error:', err);
    }
  };

  const languageOptions: DropdownOption[] = [
    { label: 'Spanish (Español)', value: 'es' },
    { label: 'English', value: 'en' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>Please fill in all the required information</Text>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <PhotoPicker
        onPhotoSelect={handlePhotoSelect}
        selectedPhoto={formData.photoUri}
        error={validationErrors.photo}
      />

      <TextInputField
        label="Full Name"
        placeholder="Enter your full name"
        value={formData.fullName}
        onChangeText={(value) => handleFieldChange('fullName', value)}
        error={validationErrors.fullName}
        required
        maxLength={50}
      />

      <TextInputField
        label="Phone Number"
        placeholder="Enter your phone number"
        value={formData.phone}
        onChangeText={(value) => handleFieldChange('phone', value.replace(/[^0-9]/g, ''))}
        error={validationErrors.phone}
        required
        keyboardType="numeric"
      />

      <TextInputField
        label="Email Address"
        placeholder="Enter your email"
        value={formData.email}
        onChangeText={(value) => handleFieldChange('email', value)}
        error={validationErrors.email}
        required
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Dropdown
        label="Gender"
        options={GENDER_OPTIONS}
        selectedValue={formData.gender}
        onValueChange={(value) => handleFieldChange('gender', value)}
        error={validationErrors.gender}
        required
      />

      <Dropdown
        label="Language"
        options={languageOptions}
        selectedValue={formData.language}
        onValueChange={(value) => handleFieldChange('language', value)}
        required
      />

      <TextInputField
        label="Password"
        placeholder="Enter password (min. 6 characters)"
        value={formData.password}
        onChangeText={(value) => handleFieldChange('password', value)}
        error={validationErrors.password}
        required
        secureTextEntry
      />

      <TextInputField
        label="Confirm Password"
        placeholder="Re-enter password"
        value={formData.confirmPassword}
        onChangeText={(value) => handleFieldChange('confirmPassword', value)}
        error={validationErrors.confirmPassword}
        required
        secureTextEntry
      />

      <Button
        title="Register"
        onPress={handleSubmit}
        loading={loading}
        disabled={loading}
        style={styles.submitButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: DIMENSIONS.PADDING,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 24,
  },
  errorBanner: {
    backgroundColor: COLORS.ERROR,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.SECONDARY,
    fontSize: 14,
  },
  submitButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});

export default RegistrationForm;
