import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppProvider } from './frontend/context/AppContext';
import StackNavigator from './frontend/navigation/StackNavigator';

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}