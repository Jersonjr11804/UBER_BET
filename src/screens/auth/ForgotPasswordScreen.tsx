/**
 * Uber_bet - Forgot Password Screen
 * Feature: Password recovery flow
 * Branch: feature/auth-screens
 * Commit: feat: create forgot password screen
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, TextInputField, ErrorAlert } from '../../components/common';
import { validateEmail } from '../../utils/validators';
import { COLORS, DIMENSIONS } from '../../constants';
import { AuthStackParamList } from '../../types';

type ForgotPasswordScreenProps = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

/**
 * Forgot Password Screen Component
 * Handles password reset request flow
 */
const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState('');

  const handleSendReset = async () => {
    if (!email) {
      setFieldError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setFieldError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      // In a real app, you would call Firebase password reset
      // await sendPasswordResetEmail(email);
      
      // For now, simulate success
      setEmailSent(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send reset email';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>

        {!emailSent ? (
          <>
            <View style={styles.content}>
              <Text style={styles.title}>Reset Password</Text>
              <Text style={styles.subtitle}>
                Enter your email address and we'll send you a link to reset your password
              </Text>

              <TextInputField
                label="Email Address"
                placeholder="Enter your email"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (fieldError) setFieldError('');
                }}
                error={fieldError}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.actionSection}>
              <Button
                title="Send Reset Link"
                onPress={handleSendReset}
                loading={loading}
                disabled={loading}
                size="large"
              />
            </View>
          </>
        ) : (
          <>
            <View style={styles.successContent}>
              <View style={styles.successIcon}>
                <Text style={styles.successIconText}>✓</Text>
              </View>
              <Text style={styles.successTitle}>Email Sent</Text>
              <Text style={styles.successMessage}>
                We've sent a password reset link to {email}
              </Text>
              <Text style={styles.successSubtext}>
                Please check your email (including spam folder) and follow the instructions to reset your password
              </Text>
            </View>

            <View style={styles.actionSection}>
              <Button
                title="Back to Login"
                onPress={() => navigation.navigate('Login')}
                size="large"
              />
              <Button
                title="Send Another Email"
                onPress={() => setEmailSent(false)}
                variant="secondary"
                size="large"
                style={{ marginTop: 12 }}
              />
            </View>
          </>
        )}
      </ScrollView>

      <ErrorAlert
        visible={!!error}
        message={error}
        onDismiss={() => setError('')}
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
  scrollView: {
    paddingHorizontal: DIMENSIONS.PADDING,
  },
  header: {
    paddingVertical: 16,
  },
  backButton: {
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    marginVertical: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 32,
    lineHeight: 20,
  },
  actionSection: {
    paddingVertical: 24,
    paddingBottom: 32,
  },
  successContent: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 64,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.SUCCESS,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  successIconText: {
    fontSize: 40,
    color: COLORS.SECONDARY,
    fontWeight: 'bold',
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 16,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 8,
    textAlign: 'center',
  },
  successSubtext: {
    fontSize: 13,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 280,
  },
});

export default ForgotPasswordScreen;
