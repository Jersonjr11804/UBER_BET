/**
 * Uber_bet - Navigation Configuration
 * Feature: React Navigation and Tab Navigation setup
 * Branch: feature/navigation
 * Commit: feat: configure navigation stack and tab navigation
 */

import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';

// Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import HomeScreen from '../screens/home/HomeScreen';
import TripRequestScreen from '../screens/trip/TripRequestScreen';
import TrackingScreen from '../screens/tracking/TrackingScreen';
import PaymentScreen from '../screens/payment/PaymentScreen';
import TripsHistoryScreen from '../screens/history/TripsHistoryScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

import { RootStackParamList, AuthStackParamList, HomeTabParamList } from '../types';
import { COLORS } from '../constants';

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const HomeTab = createBottomTabNavigator<HomeTabParamList>();

/**
 * Auth Stack Navigator
 * Handles authentication screens (Login, Register)
 */
const AuthNavigator = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
      <AuthStack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{
          animationEnabled: true,
        }}
      />
    </AuthStack.Navigator>
  );
};

/**
 * Home Tab Navigator
 * Handles Home and Profile screens with tab navigation
 */
const HomeTabNavigator = () => {
  return (
    <HomeTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.PRIMARY,
        tabBarInactiveTintColor: COLORS.TEXT_SECONDARY,
        tabBarStyle: {
          backgroundColor: COLORS.SECONDARY,
          borderTopColor: COLORS.BORDER,
          borderTopWidth: 1,
          paddingBottom: 4,
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 4,
        },
      }}
    >
      <HomeTab.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
        }}
      />
      <HomeTab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
        }}
      />
    </HomeTab.Navigator>
  );
};

/**
 * Root Navigation Stack
 * Handles all main app navigation
 */
const RootNavigator = ({ isAuthenticated }: { isAuthenticated: boolean }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="Home"
            component={HomeTabNavigator}
            options={{
              animationEnabled: false,
            }}
          />
          <Stack.Screen
            name="TripRequest"
            component={TripRequestScreen}
            options={{
              animationEnabled: true,
              cardStyle: { backgroundColor: COLORS.BACKGROUND },
            }}
          />
          <Stack.Screen
            name="Tracking"
            component={TrackingScreen}
            options={{
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="Payment"
            component={PaymentScreen}
            options={{
              animationEnabled: true,
              cardStyle: { backgroundColor: COLORS.BACKGROUND },
            }}
          />
          <Stack.Screen
            name="TripsHistory"
            component={TripsHistoryScreen}
            options={{
              animationEnabled: true,
              cardStyle: { backgroundColor: COLORS.BACKGROUND },
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
          options={{
            animationEnabled: false,
          }}
        />
      )}
    </Stack.Navigator>
  );
};

/**
 * Main Navigation Container
 * Entry point for all navigation
 */
const Navigation = () => {
  const auth = useSelector((state: any) => state.auth);

  return (
    <NavigationContainer>
      <RootNavigator isAuthenticated={auth.isAuthenticated} />
    </NavigationContainer>
  );
};

export default Navigation;
