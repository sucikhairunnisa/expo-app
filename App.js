import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';

/**
 * Root App Component
 * Bootstraps the application, providing safe areas and the screen navigation flow.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor="#FFF8F0" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
