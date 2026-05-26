/**
 * Uber_bet - Main Application Entry Point
 * Feature: Root app configuration with Redux and Navigation
 * Branch: feature/app-setup
 * Commit: feat: configure main app entry point with Redux store and navigation
 */

import React, { useEffect } from 'react';
import { StatusBar, ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './src/redux/store';
import Navigation from './src/navigation/RootNavigator';
import { initializeFirebase, onAuthChange } from './src/services/firebase/authService';
import { setUser } from './src/redux/slices/authSlice';
import { COLORS } from './src/constants';

/**
 * App content component
 * Handles authentication state and renders navigation
 */
function AppContent() {
  const dispatch = useDispatch();
  const auth = useSelector((state: any) => state.auth);
  const [isInitializing, setIsInitializing] = React.useState(true);

  useEffect(() => {
    // Initialize Firebase
    initializeFirebase();

    // Set up auth state listener
    const unsubscribe = onAuthChange((user) => {
      if (user) {
        dispatch(setUser(user));
      } else {
        dispatch(setUser(null));
      }
      setIsInitializing(false);
    });

    return unsubscribe;
  }, [dispatch]);

  if (isInitializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.BACKGROUND }}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.PRIMARY} />
      <Navigation />
    </SafeAreaProvider>
  );
}

/**
 * Root App component
 * Wraps Redux provider and renders app content
 */
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
