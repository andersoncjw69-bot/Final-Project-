/**
 * Project 03: Explore & Share
 * Main App Entry Point (100% Complete)
 *
 * This app demonstrates:
 * - API integration (Activity 07)
 * - Rich UI with SectionList (Activity 08)
 * - Authentication with Context (Activity 09)
 *
 * Architecture:
 * - Tab Navigation with 4 screens
 * - AuthProvider wrapping entire app
 * - Centralized API service layer
 * - Reusable components
 *
 * Student TODOs are in:
 * - services/CommunityAPI.js (TODO #1, #2, #3)
 * - contexts/AuthContext.js (TODO #1)
 * - screens/FeedScreen.js (TODO #1, #2)
 * - screens/SearchScreen.js (TODO #1, #2, #3, #4)
 * - screens/ShareScreen.js (TODO #1, #2, #3)
 */

import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import FeedScreen from './screens/FeedScreen';
import SearchScreen from './screens/SearchScreen';
import ProfileScreen from './screens/ProfileScreen';
import ShareScreen from './screens/ShareScreen';

// Import contexts
import { AuthProvider } from './contexts/AuthContext';

const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Feed':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Search':
              iconName = focused ? 'search' : 'search-outline';
              break;
            case 'Share':
              iconName = focused ? 'add-circle' : 'add-circle-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          tabBarLabel: 'Feed',
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
        }}
      />
      <Tab.Screen
        name="Share"
        component={ShareScreen}
        options={{
          tabBarLabel: 'Share',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <NavigationContainer>
            <StatusBar style="auto" />
            <MainTabNavigator />
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </AuthProvider>
  );
}

/**
 * PROJECT ARCHITECTURE NOTES:
 *
 * Integration Pattern (Activities 07-09):
 *
 * 1. Activity 07 (API Integration):
 *    - services/CommunityAPI.js - Centralized API calls
 *    - screens/FeedScreen.js - API consumption with loading/error states
 *    - Pattern: try-catch, loading states, user-friendly errors
 *
 * 2. Activity 08 (Rich UI):
 *    - screens/SearchScreen.js - SectionList for categorized results
 *    - components/EventCard.js - Reusable card components
 *    - Pattern: FlatList optimization, RefreshControl, empty states
 *
 * 3. Activity 09 (Authentication):
 *    - contexts/AuthContext.js - Global auth state management
 *    - screens/ProfileScreen.js - Conditional rendering based on auth
 *    - screens/ShareScreen.js - Protected actions requiring auth
 *    - Pattern: Context API, AsyncStorage persistence, useContext hook
 *
 * Data Flow:
 * App.js (AuthProvider)
 *   ├─> FeedScreen -> CommunityAPI.fetchEvents()
 *   ├─> SearchScreen -> CommunityAPI.searchContent()
 *   ├─> ShareScreen -> CommunityAPI.shareContent() + AuthContext
 *   └─> ProfileScreen -> AuthContext (user state)
 *
 * Student Learning Path:
 * 1. Complete CommunityAPI methods (TODO #1, #2, #3)
 * 2. Complete AuthContext.signIn() (TODO #1)
 * 3. Integrate API calls in screens
 * 4. Test authentication flow
 * 5. Add optional enhancements (network status, debouncing)
 *
 * Production Readiness (65-70%):
 * ✅ Complete: Navigation, UI components, screen layouts, context structure
 * ⚠️  TODO: API implementations, auth logic, error handling details
 * ⚠️  Future: Real backend, image uploads, push notifications, testing
 *
 * This foundation is ready for Project 04 enhancements:
 * - Performance optimization (C10)
 * - Comprehensive testing (C11)
 * - Production deployment (C12)
 */
