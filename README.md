# Project 03: Explore & Share - Discovery Challenge

A community discovery app that integrates API calls, rich UI patterns, and authentication. This project combines Activities 07-09 to transform a local photo app into a connected community platform.

## Overview

**Project Type:** Community Discovery Platform
**Completion Status:** 65-70% (Educational Template)
**Builds On:** Projects 01-02, Activities 01-09
**Learning Focus:** API Integration, Rich UI, Authentication

## What's Included (Pre-built)

### Complete Features
- Bottom tab navigation (Feed, Search, Share, Profile)
- Screen layouts with professional styling
- Component library (EventCard, SearchBar, ActionButton)
- AuthContext structure with AsyncStorage persistence
- CommunityAPI service class pattern
- Loading and error state handling
- Mock data for testing

### Student Tasks (30-35% to Complete)

#### TODO #1: CommunityAPI.fetchEvents() [30 min]
**File:** `services/CommunityAPI.js`
**Pattern from:** Activity 07 (WeatherAPI integration)

```javascript
// Implement fetch logic:
// 1. Simulate network delay (500ms)
// 2. Return filtered mock events
// 3. Handle errors with try-catch
// 4. Return event array
```

#### TODO #2: CommunityAPI.searchContent() [35 min]
**File:** `services/CommunityAPI.js`
**Pattern from:** Activity 07 + Activity 08 (Search and categorization)

```javascript
// Implement search logic:
// 1. Validate query (minimum 2 characters)
// 2. Search through events, locations, people
// 3. Return categorized results object
// 4. Handle errors
```

#### TODO #3: AuthContext.signIn() [30 min]
**File:** `contexts/AuthContext.js`
**Pattern from:** Activity 09 (Authentication flow)

```javascript
// Implement authentication:
// 1. Validate email and password
// 2. Create mock user object (or call real API)
// 3. Save user to state and AsyncStorage
// 4. Return success/error result
```

#### TODO #4: Integrate APIs in Screens [20 min each]
**Files:** `screens/FeedScreen.js`, `screens/SearchScreen.js`, `screens/ShareScreen.js`

- FeedScreen: Call CommunityAPI.fetchEvents() in loadEvents()
- SearchScreen: Call CommunityAPI.searchContent() in handleSearch()
- ShareScreen: Call CommunityAPI.shareContent() in handleShare()

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on mobile device

### Installation

1. **Navigate to project directory:**
   ```bash
   cd project-03-explore-share
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start development server:**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on device/simulator:**
   - iOS: Press `i` or scan QR code with Camera
   - Android: Press `a` or scan QR code with Expo Go
   - Web: Press `w`

## Project Structure

```
project-03-explore-share/
├── App.js                      # Main app with navigation and AuthProvider
├── package.json                # Dependencies (React 19, React Native 0.79.5)
├── screens/
│   ├── FeedScreen.js          # Community events feed (TODO #1)
│   ├── SearchScreen.js        # Search with categorization (TODO #2, #4)
│   ├── ProfileScreen.js       # User profile with auth state
│   └── ShareScreen.js         # Share content form (TODO #3)
├── components/
│   ├── EventCard.js           # Event display card (100% complete)
│   ├── SearchBar.js           # Reusable search input (100% complete)
│   └── ActionButton.js        # Primary action button (100% complete)
├── services/
│   └── CommunityAPI.js        # API service layer (TODO #1, #2, #3)
├── contexts/
│   └── AuthContext.js         # Authentication context (TODO #1)
└── README.md                  # This file
```

## Activity Integration Guide

### Activity 07: API Integration
**Where:** `services/CommunityAPI.js`, `screens/FeedScreen.js`

**Pattern:**
```javascript
// Service class pattern
static async fetchEvents() {
  try {
    await simulateNetworkDelay();
    const data = filterMockData();
    return data;
  } catch (error) {
    throw new Error('User-friendly message');
  }
}

// Screen consumption
const loadEvents = async () => {
  setLoading(true);
  setError(null);
  try {
    const data = await CommunityAPI.fetchEvents();
    setEvents(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

### Activity 08: Rich UI with SectionList
**Where:** `screens/SearchScreen.js`

**Pattern:**
```javascript
// Categorize results
const sections = [
  { title: 'Events', data: results.events || [] },
  { title: 'Locations', data: results.locations || [] },
  { title: 'People', data: results.people || [] },
].filter(section => section.data.length > 0);

// Render with SectionList
<SectionList
  sections={sections}
  renderItem={renderItem}
  renderSectionHeader={renderSectionHeader}
  keyExtractor={(item) => item.id.toString()}
/>
```

### Activity 09: Authentication Context
**Where:** `contexts/AuthContext.js`, `screens/ProfileScreen.js`

**Pattern:**
```javascript
// Provider setup
<AuthProvider>
  <NavigationContainer>
    <MainTabNavigator />
  </NavigationContainer>
</AuthProvider>

// Consumer usage
const { user, signIn, signOut } = useContext(AuthContext);

// Conditional rendering
if (!user) {
  return <SignInPrompt />;
}
return <ProfileContent />;
```

## Mock Data Structure

### Events
```javascript
{
  id: 1,
  title: 'Community Cleanup Day',
  description: 'Join us for our monthly community cleanup...',
  category: 'volunteer',
  date: '2025-11-15T10:00:00',
  location: 'Central Park',
  organizer: 'Green Team',
  attendees: 24
}
```

### User Object
```javascript
{
  id: '1',
  name: 'Demo User',
  email: 'user@example.com',
  avatar: null,
  bio: 'Community member since 2025',
  stats: { posts: 5, followers: 24, following: 18 }
}
```

## Testing Checklist

### Functionality Tests
- [ ] Feed loads events successfully
- [ ] Pull-to-refresh updates feed
- [ ] Search returns categorized results
- [ ] Can sign in and see profile
- [ ] Share form validates inputs
- [ ] Sign out clears user state
- [ ] App remembers auth state on restart

### User Experience Tests
- [ ] Loading states show during API calls
- [ ] Error messages are user-friendly
- [ ] Empty states provide guidance
- [ ] Tab navigation is smooth
- [ ] Forms handle validation properly

### Code Quality Tests
- [ ] API methods are in CommunityAPI service
- [ ] Auth logic is in AuthContext
- [ ] Components are reusable
- [ ] No console errors or warnings

## Common Issues & Solutions

### Issue: "TODO #1: Implement fetchEvents()"
**Solution:** Complete the implementation in `services/CommunityAPI.js`
```javascript
static async fetchEvents() {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...MOCK_EVENTS];
}
```

### Issue: "Cannot read property 'user' of undefined"
**Solution:** Ensure AuthProvider wraps NavigationContainer in `App.js`

### Issue: Search returns empty results
**Solution:** Check searchContent() implementation:
- Query validation (minimum 2 characters)
- Case-insensitive search
- Return object with events, locations, people arrays

### Issue: AsyncStorage not persisting
**Solution:** Check AsyncStorage.setItem() is called:
```javascript
await AsyncStorage.setItem('user', JSON.stringify(userData));
```

## Optional Enhancements

### Beginner Extensions
1. Add category filters to FeedScreen
2. Add date formatting to EventCard
3. Add user bio editing to ProfileScreen
4. Add character counters to ShareScreen

### Intermediate Extensions
1. Add network status monitoring with NetInfo
2. Implement search debouncing (300ms delay)
3. Add image picker to ShareScreen
4. Add event favorites feature

### Advanced Extensions
1. Connect to real Firebase backend
2. Implement push notifications
3. Add real-time chat
4. Implement geolocation for nearby events

## Learning Objectives

By completing this project, you will:
- Integrate external APIs into mobile apps
- Build rich UIs with SectionList categorization
- Implement authentication with Context API
- Handle loading, error, and empty states
- Persist data with AsyncStorage
- Create reusable component libraries
- Follow professional API service patterns

## Next Steps (Project 04)

This project gives you a fully functional connected app. In Project 04, you'll add:
- Performance optimization (C10)
- Comprehensive testing (C11)
- Production deployment (C12)
- Portfolio showcase polish

## Support Resources

- **Activity 07 Template:** Review WeatherAPI implementation pattern
- **Activity 08 Template:** Review SectionList categorization
- **Activity 09 Template:** Review AuthContext pattern
- **Project MDX:** See "Project 03- Explore and Share (NEW).mdx" for detailed requirements

## Troubleshooting

### Can't install dependencies
```bash
npm install --legacy-peer-deps --force
```

### Metro bundler issues
```bash
npx expo start -c
```

### AsyncStorage errors on iOS
```bash
cd ios && pod install && cd ..
npx expo run:ios
```

---

**Template Status:** 65-70% Complete (Educational)
**Estimated Completion Time:** 2-3 hours for core TODOs
**Difficulty Level:** Intermediate-Advanced

**Remember:** This is a learning template. Focus on understanding the patterns from Activities 07-09 rather than building production features. Your implementation demonstrates educational concepts clearly!
