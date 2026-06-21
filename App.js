/**
 * AI Study Coach
 * Full-stack Mobile Application
 */

import React, { useContext } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme as NavDarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import LoginScreen from './screens/LoginScreen';
import ChatScreen from './screens/ChatScreen';
import QuizScreen from './screens/QuizScreen';
import PlanScreen from './screens/PlanScreen';

// Import contexts
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { ThemeProvider, ThemeContext } from './contexts/ThemeContext';

const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { signOut } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Chat') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          else if (route.name === 'Quiz') iconName = focused ? 'document-text' : 'document-text-outline';
          else if (route.name === 'Plan') iconName = focused ? 'calendar' : 'calendar-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
        headerStyle: {
          backgroundColor: theme.colors.card,
        },
        headerTintColor: theme.colors.text,
        headerRight: () => (
          <View style={{ flexDirection: 'row', marginRight: 16 }}>
            <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 16 }}>
              <Ionicons name={theme.isDark ? 'sunny' : 'moon'} size={24} color={theme.colors.text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={signOut}>
              <Ionicons name="log-out-outline" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
        ),
      })}
    >
      <Tab.Screen name="Chat" component={ChatScreen} options={{ title: 'AI Coach' }} />
      <Tab.Screen name="Quiz" component={QuizScreen} options={{ title: 'Quizzes' }} />
      <Tab.Screen name="Plan" component={PlanScreen} options={{ title: 'Study Plan' }} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { user } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  
  const navTheme = theme.isDark ? NavDarkTheme : DefaultTheme;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar style={theme.isDark ? "light" : "dark"} />
      {user ? (
        <NavigationContainer theme={navTheme}>
          <MainTabNavigator />
        </NavigationContainer>
      ) : (
        <LoginScreen />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SafeAreaProvider>
          <RootNavigator />
        </SafeAreaProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
