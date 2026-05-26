/**
 * Uber_bet - Firebase Authentication Service
 * Feature: Firebase authentication and user management
 * Branch: feature/firebase-auth
 * Commit: feat: implement Firebase authentication service
 */

import { initializeApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  Auth,
} from 'firebase/auth';
import { getFirestore, Firestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { FIREBASE_CONFIG } from '../../constants';
import { User } from '../../types';
import { Platform } from 'react-native';

let auth: Auth;
let firestore: Firestore;

/**
 * Initializes Firebase app and services
 */
export const initializeFirebase = (): void => {
  try {
    const app = initializeApp(FIREBASE_CONFIG);

    // Initialize Auth with persistence for mobile
    if (Platform.OS === 'web') {
      auth = getAuth(app);
    } else {
      auth = initializeAuth(app, {
        persistence: require('@react-native-firebase/auth').getReactNativePersistence(
          require('@react-native-async-storage/async-storage').default
        ),
      });
    }

    firestore = getFirestore(app);
  } catch (error) {
    console.error('Firebase initialization error:', error);
  }
};

/**
 * Gets the Auth instance
 * @returns Auth instance
 */
export const getAuthInstance = (): Auth => {
  if (!auth) {
    initializeFirebase();
  }
  return auth;
};

/**
 * Gets the Firestore instance
 * @returns Firestore instance
 */
export const getFirestoreInstance = (): Firestore => {
  if (!firestore) {
    initializeFirebase();
  }
  return firestore;
};

/**
 * Registers a new user with email and password
 * @param email - User email
 * @param password - User password
 * @param userData - Additional user data
 * @returns Promise<User> - Created user
 */
export const registerWithEmail = async (
  email: string,
  password: string,
  userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>
): Promise<User> => {
  try {
    const authInstance = getAuthInstance();
    const firestoreInstance = getFirestoreInstance();

    // Create authentication user
    const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
    const userId = userCredential.user.uid;

    // Create user document in Firestore
    const userDoc: User = {
      id: userId,
      email,
      fullName: userData.fullName,
      phone: userData.phone,
      gender: userData.gender,
      language: userData.language,
      photoUrl: userData.photoUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(doc(firestoreInstance, 'users', userId), userDoc);
    return userDoc;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Registration failed';
    throw new Error(errorMessage);
  }
};

/**
 * Signs in user with email and password
 * @param email - User email
 * @param password - User password
 * @returns Promise<User> - Authenticated user
 */
export const signInWithEmail = async (email: string, password: string): Promise<User> => {
  try {
    const authInstance = getAuthInstance();
    const firestoreInstance = getFirestoreInstance();

    const userCredential = await signInWithEmailAndPassword(authInstance, email, password);
    const userId = userCredential.user.uid;

    // Fetch user document from Firestore
    const userDoc = await getDoc(doc(firestoreInstance, 'users', userId));
    if (!userDoc.exists()) {
      throw new Error('User document not found');
    }

    return userDoc.data() as User;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Sign in failed';
    throw new Error(errorMessage);
  }
};

/**
 * Signs out the current user
 * @returns Promise<void>
 */
export const signOutUser = async (): Promise<void> => {
  try {
    const authInstance = getAuthInstance();
    await signOut(authInstance);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Sign out failed';
    throw new Error(errorMessage);
  }
};

/**
 * Sets up listener for authentication state changes
 * @param callback - Callback function when auth state changes
 * @returns Unsubscribe function
 */
export const onAuthChange = (callback: (user: User | null) => void) => {
  try {
    const authInstance = getAuthInstance();
    const firestoreInstance = getFirestoreInstance();

    return onAuthStateChanged(authInstance, async (authUser) => {
      if (authUser) {
        const userDoc = await getDoc(doc(firestoreInstance, 'users', authUser.uid));
        if (userDoc.exists()) {
          callback(userDoc.data() as User);
        }
      } else {
        callback(null);
      }
    });
  } catch (error) {
    console.error('Auth state listener error:', error);
    return () => {};
  }
};

/**
 * Updates user profile in Firestore
 * @param userId - User ID
 * @param userData - Updated user data
 * @returns Promise<void>
 */
export const updateUserInFirestore = async (
  userId: string,
  userData: Partial<User>
): Promise<void> => {
  try {
    const firestoreInstance = getFirestoreInstance();
    const updatedData = {
      ...userData,
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(firestoreInstance, 'users', userId), updatedData, { merge: true });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Update failed';
    throw new Error(errorMessage);
  }
};

/**
 * Uploads user profile photo
 * @param userId - User ID
 * @param photoUri - Photo URI from device
 * @returns Promise<string> - Download URL of uploaded photo
 */
export const uploadProfilePhoto = async (userId: string, photoUri: string): Promise<string> => {
  try {
    const storage = getStorage();
    const photoRef = ref(storage, `profile_photos/${userId}.jpg`);

    const response = await fetch(photoUri);
    const blob = await response.blob();
    await uploadBytes(photoRef, blob);

    const downloadUrl = await getDownloadURL(photoRef);
    return downloadUrl;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Photo upload failed';
    throw new Error(errorMessage);
  }
};

/**
 * Fetches user from Firestore
 * @param userId - User ID
 * @returns Promise<User | null> - User data or null
 */
export const fetchUserById = async (userId: string): Promise<User | null> => {
  try {
    const firestoreInstance = getFirestoreInstance();
    const userDoc = await getDoc(doc(firestoreInstance, 'users', userId));
    return userDoc.exists() ? (userDoc.data() as User) : null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};
