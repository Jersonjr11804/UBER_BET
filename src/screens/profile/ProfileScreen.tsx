/**
 * Uber_bet - Profile Screen
 * Feature: User profile and preferences management
 * Branch: feature/profile-screen
 * Commit: feat: create user profile screen with edit capabilities
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { Button, TextInputField, Dropdown, LoadingIndicator, ErrorAlert } from '../../components/common';
import { PhotoPicker } from '../../components/forms';
import { validateRegistrationForm } from '../../utils/validators';
import { updateUserInFirestore, uploadProfilePhoto } from '../../services/firebase/authService';
import { updateUserProfile, logoutUser } from '../../redux/slices/authSlice';
import { COLORS, DIMENSIONS, GENDER_OPTIONS } from '../../constants';
import { RootStackParamList } from '../../types';

type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * Profile Screen Component
 * Manages user profile information and preferences
 */
const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const auth = useSelector((state: any) => state.auth);
  const user = auth.user;

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    email: user?.email || '',
    gender: user?.gender || '',
    language: user?.language || 'en',
    photoUri: user?.photoUrl || '',
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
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

  const handleSaveChanges = async () => {
    // Validate form
    const validation = validateRegistrationForm({
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      gender: formData.gender,
      language: formData.language,
    });

    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      // Upload photo if changed
      let photoUrl = user?.photoUrl;
      if (formData.photoUri && formData.photoUri !== user?.photoUrl) {
        photoUrl = await uploadProfilePhoto(user.id, formData.photoUri);
      }

      // Update user in Firestore
      await updateUserInFirestore(user.id, {
        fullName: formData.fullName,
        phone: formData.phone,
        gender: formData.gender as 'male' | 'female' | 'other',
        language: formData.language as 'es' | 'en',
        photoUrl,
      });

      // Update Redux state
      dispatch(
        updateUserProfile({
          fullName: formData.fullName,
          phone: formData.phone,
          gender: formData.gender,
          language: formData.language,
          photoUrl,
        })
      );

      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update profile';
      setErrorAlert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Logout',
        onPress: async () => {
          setLoading(true);
          try {
            dispatch(logoutUser() as any);
          } catch (error) {
            setErrorAlert('Failed to logout');
          } finally {
            setLoading(false);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  const languageOptions = [
    { label: 'Spanish (Español)', value: 'es' },
    { label: 'English', value: 'en' },
  ];

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateTitle}>Not Logged In</Text>
          <Text style={styles.emptyStateMessage}>
            Please login to view your profile
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <TouchableOpacity
            onPress={() => (isEditing ? setIsEditing(false) : setIsEditing(true))}
          >
            <Text style={styles.editButton}>{isEditing ? 'Cancel' : 'Edit'}</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Photo */}
        {isEditing ? (
          <View style={styles.section}>
            <PhotoPicker
              onPhotoSelect={handlePhotoSelect}
              selectedPhoto={formData.photoUri}
            />
          </View>
        ) : (
          <View style={styles.photoSection}>
            {user.photoUrl ? (
              <Image source={{ uri: user.photoUrl }} style={styles.profilePhoto} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoPlaceholderText}>👤</Text>
              </View>
            )}
          </View>
        )}

        {/* Profile Information */}
        <View style={styles.section}>
          {isEditing ? (
            <>
              <Text style={styles.sectionTitle}>Edit Profile</Text>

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
                label="Email"
                placeholder="Email address"
                value={formData.email}
                onChangeText={(value) => handleFieldChange('email', value)}
                error={validationErrors.email}
                required
                editable={false}
              />

              <TextInputField
                label="Phone Number"
                placeholder="Phone number"
                value={formData.phone}
                onChangeText={(value) =>
                  handleFieldChange('phone', value.replace(/[^0-9]/g, ''))
                }
                error={validationErrors.phone}
                required
                keyboardType="numeric"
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

              <Button
                title="Save Changes"
                onPress={handleSaveChanges}
                loading={loading}
                disabled={loading}
                style={{ marginTop: 16 }}
              />
            </>
          ) : (
            <>
              <Text style={styles.sectionTitle}>Profile Information</Text>

              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Full Name</Text>
                  <Text style={styles.infoValue}>{user.fullName}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>{user.email}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Phone</Text>
                  <Text style={styles.infoValue}>{user.phone}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Gender</Text>
                  <Text style={styles.infoValue}>
                    {user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
                  </Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Language</Text>
                  <Text style={styles.infoValue}>
                    {user.language === 'es' ? 'Spanish' : 'English'}
                  </Text>
                </View>
              </View>

              {/* Account Stats */}
              <View style={styles.statsSection}>
                <Text style={styles.sectionTitle}>Account Statistics</Text>
                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Total Trips</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>4.8</Text>
                    <Text style={styles.statLabel}>Rating</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>$245</Text>
                    <Text style={styles.statLabel}>Total Spent</Text>
                  </View>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Logout Button */}
        {!isEditing && (
          <View style={styles.actionSection}>
            <Button
              title="Logout"
              onPress={handleLogout}
              variant="danger"
              size="large"
            />
          </View>
        )}
      </ScrollView>

      <LoadingIndicator visible={loading} message="Updating profile..." />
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
  editButton: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.SECONDARY,
  },
  photoSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  profilePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: COLORS.PRIMARY,
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.BORDER,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.PRIMARY,
  },
  photoPlaceholderText: {
    fontSize: 56,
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
  infoCard: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    padding: DIMENSIONS.PADDING,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BORDER,
  },
  statsSection: {
    marginTop: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.SECONDARY,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.PRIMARY,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
  actionSection: {
    paddingHorizontal: DIMENSIONS.PADDING,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.PADDING,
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
});

export default ProfileScreen;
