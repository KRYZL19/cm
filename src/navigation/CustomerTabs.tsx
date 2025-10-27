import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CreateJobScreen } from '../screens/customer/CreateJobScreen';
import { ChatListScreen } from '../screens/ChatListScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { CustomerProfileScreen } from '../screens/customer/CustomerProfileScreen';

const Tab = createBottomTabNavigator();

const iconMap: Record<string, string> = {
  Home: '🏠',
  Messages: '💬',
  Calendar: '🗓️',
  Profile: '👤',
};

export const CustomerTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FF8C42',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: { borderTopLeftRadius: 20, borderTopRightRadius: 20, height: 70 },
        tabBarIcon: ({ color }) => (
          <Text style={{ fontSize: 20, color }}>{iconMap[route.name] ?? '⬡'}</Text>
        ),
        tabBarLabelStyle: { fontSize: 12, marginBottom: 6 },
      })}
    >
      <Tab.Screen name="Home" component={CreateJobScreen as React.ComponentType<any>} />
      <Tab.Screen name="Messages" component={ChatListScreen as React.ComponentType<any>} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Profile" component={CustomerProfileScreen} />
    </Tab.Navigator>
  );
};

export default CustomerTabs;
