/**
 * Uber_bet - Payment Gateway Screen
 * Feature: Payment processing with Stripe and Mercado Libre
 * Branch: feature/payment-gateway
 * Commit: feat: create payment gateway screen with multiple payment methods
 */

import React, { useState } from 'react';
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
import { Button, Dropdown, DropdownOption, LoadingIndicator, ErrorAlert } from '../../components/common';
import {
  createStripePaymentIntent,
  createMercadoLibrePreference,
  savePaymentMethod,
} from '../../services/payment/paymentService';
import { COLORS, DIMENSIONS } from '../../constants';
import { RootStackParamList } from '../../types';

type PaymentScreenProps = NativeStackScreenProps<RootStackParamList, 'Payment'>;

const PAYMENT_METHODS: DropdownOption[] = [
  { label: 'Stripe - Credit/Debit Card', value: 'stripe' },
  { label: 'Mercado Libre', value: 'mercado_libre' },
];

/**
 * Payment Gateway Screen Component
 * Allows users to pay for trips using Stripe or Mercado Libre
 */
const PaymentScreen: React.FC<PaymentScreenProps> = ({ navigation, route }) => {
  const { tripId, fare } = route.params;

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('stripe');
  const [loading, setLoading] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  // Payment form fields
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');

  const handleStripePayment = async () => {
    if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
      setErrorAlert('Please fill in all card details');
      return;
    }

    setLoading(true);
    try {
      // Create payment intent
      const paymentIntent = await createStripePaymentIntent(fare * 100, 'USD');

      if (paymentIntent.success) {
        // In a real app, you would use Stripe's native components
        // to complete the payment. This is a simplified version.

        // Optionally save card
        if (saveCard) {
          await savePaymentMethod({
            type: 'credit_card',
            isDefault: false,
            lastFour: cardNumber.slice(-4),
          });
        }

        // Navigate to trip history on success
        navigation.replace('TripsHistory');
      } else {
        setErrorAlert('Payment failed. Please try again.');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Payment processing failed';
      setErrorAlert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleMercadoLibrePayment = async () => {
    setLoading(true);
    try {
      // Create Mercado Libre preference
      const preference = await createMercadoLibrePreference(fare, 'COP', `Trip ${tripId}`);

      if (preference.success) {
        // In a real app, you would redirect to Mercado Libre checkout
        // For now, simulate success
        navigation.replace('TripsHistory');
      } else {
        setErrorAlert('Payment initialization failed. Please try again.');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Payment processing failed';
      setErrorAlert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = () => {
    if (selectedPaymentMethod === 'stripe') {
      handleStripePayment();
    } else {
      handleMercadoLibrePayment();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Complete Payment</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Fare Summary */}
        <View style={styles.section}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Trip ID:</Text>
              <Text style={styles.summaryValue}>{tripId}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Base Fare:</Text>
              <Text style={styles.summaryValue}>${(fare * 0.8).toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Taxes & Fees:</Text>
              <Text style={styles.summaryValue}>${(fare * 0.2).toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalValue}>${fare.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Payment Method</Text>
          <Dropdown
            options={PAYMENT_METHODS}
            selectedValue={selectedPaymentMethod}
            onValueChange={setSelectedPaymentMethod}
          />
        </View>

        {/* Stripe Payment Form */}
        {selectedPaymentMethod === 'stripe' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Card Details</Text>

            <View style={styles.formField}>
              <Text style={styles.label}>Cardholder Name</Text>
              <View style={styles.input}>
                <Text style={styles.inputText}>{cardholderName || 'John Doe'}</Text>
              </View>
            </View>

            <View style={styles.formField}>
              <Text style={styles.label}>Card Number</Text>
              <View style={styles.input}>
                <Text style={styles.inputText}>
                  {cardNumber || '•••• •••• •••• ••••'}
                </Text>
              </View>
            </View>

            <View style={styles.rowFields}>
              <View style={[styles.formField, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Expiry Date</Text>
                <View style={styles.input}>
                  <Text style={styles.inputText}>{expiryDate || 'MM/YY'}</Text>
                </View>
              </View>
              <View style={[styles.formField, { flex: 1 }]}>
                <Text style={styles.label}>CVV</Text>
                <View style={styles.input}>
                  <Text style={styles.inputText}>{cvv || '•••'}</Text>
                </View>
              </View>
            </View>

            {/* Save Card Checkbox */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setSaveCard(!saveCard)}
            >
              <View style={[styles.checkbox, saveCard && styles.checkboxChecked]}>
                {saveCard && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkboxLabel}>Save card for future use</Text>
            </TouchableOpacity>

            <Text style={styles.disclaimer}>
              Your card information is secure and encrypted. We never store your full card details.
            </Text>
          </View>
        )}

        {/* Mercado Libre Info */}
        {selectedPaymentMethod === 'mercado_libre' && (
          <View style={styles.section}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Mercado Libre Payment</Text>
              <Text style={styles.infoText}>
                You will be redirected to Mercado Libre to complete the payment securely.
              </Text>
              <Text style={styles.infoText}>
                Accepted payment methods: Credit/Debit cards, Mercado Pago wallet, Bank transfer.
              </Text>
            </View>
          </View>
        )}

        {/* Payment Button */}
        <View style={styles.actionSection}>
          <Button
            title={`Pay $${fare.toFixed(2)}`}
            onPress={handlePayment}
            loading={loading}
            disabled={loading}
            size="large"
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Cancel"
            onPress={() => navigation.goBack()}
            variant="secondary"
            size="large"
            disabled={loading}
          />
        </View>
      </ScrollView>

      <LoadingIndicator visible={loading} message="Processing payment..." />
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
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.SECONDARY,
  },
  closeButton: {
    fontSize: 24,
    color: COLORS.SECONDARY,
  },
  section: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.SUCCESS,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  totalRow: {
    paddingVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.SUCCESS,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BORDER,
    marginVertical: 8,
  },
  formField: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 12,
    backgroundColor: COLORS.SECONDARY,
  },
  inputText: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
  rowFields: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY,
  },
  checkmark: {
    color: COLORS.SECONDARY,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
  disclaimer: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
    fontStyle: 'italic',
    marginTop: 12,
    lineHeight: 16,
  },
  infoCard: {
    backgroundColor: COLORS.INFO,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.SECONDARY,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.SECONDARY,
    marginBottom: 6,
    lineHeight: 18,
  },
  actionSection: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    paddingBottom: 32,
  },
});

export default PaymentScreen;
