/**
 * Uber_bet - Register Screen
 * Feature: New user registration
 * Branch: feature/auth-screens
 * Commit: feat: create registration screen with form validation
 */

import React, { useState } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RegistrationForm } from '../../components/forms';
import { LoadingIndicator, ErrorAlert } from '../../components/common';
import { registerWithEmail, uploadProfilePhoto } from '../../services/firebase/authService';
import { setUser } from '../../redux/slices/authSlice';
import { COLORS, DIMENSIONS } from '../../constants';
import { AuthStackParamList, User } from '../../types';

type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

/**
 * Register Screen Component
 * Handles new user registration with profile setup
 */
const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');

  const handleRegister = async (data: Partial<User> & { password: string; photoUri?: string }) => {
    setLoading(true);
    try {
      // Create user account
      const newUser = await registerWithEmail(data.email, data.password, {
        fullName: data.fullName || '',
        phone: data.phone || '',
        gender: data.gender || 'other',
        language: data.language || 'en',
      });

      // Upload profile photo if provided
      if (data.photoUri) {
        try {
          const photoUrl = await uploadProfilePhoto(newUser.id, data.photoUri);
          newUser.photoUrl = photoUrl;
        } catch (photoError) {
          console.warn('Failed to upload profile photo:', photoError);
        }
      }

      dispatch(setUser(newUser));
      // Navigation will happen automatically when auth state changes
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      setErrorAlert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <RegistrationForm onSubmit={handleRegister} loading={loading} error={errorAlert} />

      <LoadingIndicator visible={loading} message="Creating account..." />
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
});

export default RegisterScreen;
