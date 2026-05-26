/**
 * Uber_bet - Photo Picker Component
 * Feature: Image selection from device
 * Branch: feature/form-components
 * Commit: feat: create photo picker component for profile picture
 */

import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import { COLORS, DIMENSIONS } from '../../constants';

interface PhotoPickerProps {
  onPhotoSelect: (photoUri: string) => void;
  selectedPhoto?: string;
  error?: string;
}

/**
 * Photo Picker Component
 * Allows user to select or take a photo
 */
const PhotoPicker: React.FC<PhotoPickerProps> = ({ onPhotoSelect, selectedPhoto, error }) => {
  const [loading, setLoading] = useState(false);

  const handlePhotoSelect = () => {
    Alert.alert(
      'Select Photo',
      'Choose how to add a photo',
      [
        {
          text: 'Camera',
          onPress: () => pickFromCamera(),
        },
        {
          text: 'Gallery',
          onPress: () => pickFromGallery(),
        },
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
      ]
    );
  };

  const pickFromCamera = () => {
    setLoading(true);
    ImagePicker.launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      (response) => {
        setLoading(false);
        if (response.didCancel) {
          return;
        }
        if (response.errorCode) {
          Alert.alert('Error', 'Failed to capture photo');
          return;
        }
        if (response.assets?.[0]?.uri) {
          onPhotoSelect(response.assets[0].uri);
        }
      }
    );
  };

  const pickFromGallery = () => {
    setLoading(true);
    ImagePicker.launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      (response) => {
        setLoading(false);
        if (response.didCancel) {
          return;
        }
        if (response.errorCode) {
          Alert.alert('Error', 'Failed to select photo');
          return;
        }
        if (response.assets?.[0]?.uri) {
          onPhotoSelect(response.assets[0].uri);
        }
      }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Profile Photo</Text>

      <TouchableOpacity
        style={[styles.photoContainer, error && styles.errorBorder]}
        onPress={handlePhotoSelect}
        disabled={loading}
      >
        {selectedPhoto ? (
          <Image source={{ uri: selectedPhoto }} style={styles.photo} />
        ) : (
          <View style={styles.placeholderContent}>
            {loading ? (
              <ActivityIndicator size="large" color={COLORS.PRIMARY} />
            ) : (
              <>
                <Text style={styles.placeholderIcon}>📷</Text>
                <Text style={styles.placeholderText}>Tap to add photo</Text>
              </>
            )}
          </View>
        )}
      </TouchableOpacity>

      {error && <Text style={styles.error}>{error}</Text>}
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
  photoContainer: {
    width: '100%',
    height: 200,
    borderRadius: DIMENSIONS.BORDER_RADIUS,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    borderStyle: 'dashed',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND,
  },
  errorBorder: {
    borderColor: COLORS.ERROR,
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
  },
  error: {
    fontSize: 12,
    color: COLORS.ERROR,
    marginTop: 6,
  },
});

export default PhotoPicker;
