import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { RoleSelectScreen } from '../screens/RoleSelectScreen';
import { CustomerTabs } from './CustomerTabs';
import { CraftsmanTabs } from './CraftsmanTabs';
import { ChatScreen } from '../screens/ChatScreen';
import { RequestSubmittedScreen } from '../screens/customer/RequestSubmittedScreen';
import { ReviewScreen } from '../screens/customer/ReviewScreen';
import { UserRole } from '../types';

export type RootStackParamList = {
  RoleSelect: undefined;
  Customer: undefined;
  Craftsman: undefined;
  Chat: { chatId: string };
  RequestSubmitted: undefined;
  Review: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { currentRole } = useAppContext();

  const handleRoleNavigation = (navigation: any, role: UserRole) => {
    navigation.reset({
      index: 0,
      routes: [{ name: role === 'customer' ? 'Customer' : 'Craftsman' }],
    });
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!currentRole ? (
          <Stack.Screen name="RoleSelect">
            {({ navigation }) => (
              <RoleSelectScreen onRoleSelected={role => handleRoleNavigation(navigation, role)} />
            )}
          </Stack.Screen>
        ) : currentRole === 'customer' ? (
          <Stack.Screen name="Customer" component={CustomerTabs} />
        ) : (
          <Stack.Screen name="Craftsman" component={CraftsmanTabs} />
        )}
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="RequestSubmitted" component={RequestSubmittedScreen} />
        <Stack.Screen name="Review" component={ReviewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
