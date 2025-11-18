# Welcome to User Explorer App 👋

Explore, search, and manage users with this **React Native** app built with **Expo**.

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## App Features 🚀

- Browse all users and view details (address, company, website)
- Search users by name or email in real-time
- Add/remove favourites with persistent storage
- Sort users A-Z / Z-A
- Animated empty/loading states using **Lottie**
- Scroll-to-top button for long lists
- Modern gradient backgrounds and clean UI

## Technology Stack 🛠️ 

### Core Dependencies
- **Expo**: Development platform and tools for React Native
- **React Native**: Cross-platform mobile app framework
- **React**: JavaScript library for building user interfaces
- **TypeScript**: Type-safe JavaScript development

### Navigation
- **React Navigation**: Navigation library for React Native
  - `@react-navigation/native`: Core navigation functionality
  - `@react-navigation/bottom-tabs`: Bottom tab navigation
  - `@react-navigation/native-stack`: Stack navigation for detail screens

### State Management
- **Redux Toolkit**: Predictable state container for JavaScript apps
  - `@reduxjs/toolkit`: Modern Redux development toolkit
  - `react-redux`: React bindings for Redux
  - `redux-persist`: Persist Redux state to AsyncStorage

### Data Fetching
- **RTK Query**: Data fetching and caching solution from Redux Toolkit
  - Built into Redux Toolkit for efficient API calls

### UI Components
- **Expo Vector Icons**: Icon library for React Native
- **Lottie React Native**: Render After Effects animations
- **Expo Linear Gradient**: Gradient backgrounds
- **React Native Gesture Handler**: Enhanced gesture handling
- **React Native Reanimated**: Smooth animations and gestures

### Storage
- **AsyncStorage**: Asynchronous, persistent key-value storage

### Development Tools
- **TypeScript**: Type checking and compilation
- **Expo TypeScript Config**: TypeScript configuration for Expo

## Setup Instructions 🚀

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Expo CLI
- Xcode (for iOS development - macOS only)
- Android Studio (for Android development)

### Installation
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-explorer-app
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Start the development server**
   ```bash
   npm start
   ```

### Running on Different Platforms
- **Web**: `npm run web`
- **Android**: `npm run android`
- **iOS**: `npm run ios` (requires Xcode on macOS)

## 🎯 App Architecture

### Navigation Structure
The app uses a combination of stack and tab navigation:
- **Stack Navigation**: For managing screen transitions (main tabs → user details)
- **Bottom Tabs**: Main navigation with 4 tabs:
  - Home: Welcome screen with app information
  - Search: Search users by name or email
  - Users: Browse all users with sorting
  - Favourites: View favourited users

### State Management
- **Redux Store**: Centralized state management
  - `userState`: Manages favourites and sort order
  - `usersApi`: RTK Query for user data fetching
- **Persistence**: User favourites and sort preferences are saved to AsyncStorage

### Data Flow
1. **API Integration**: Uses JSONPlaceholder API for user data
2. **RTK Query**: Efficient data fetching with caching
3. **Redux Actions**: User interactions update state
4. **Component Updates**: React components re-render based on state changes

## 🎨 UI/UX Features

### Design System
- **Typography**: IBM Plex Mono font for consistent text styling
- **Color Scheme**: Light blue gradients with clean white backgrounds
- **Icons**: Ionicons for consistent iconography
- **Animations**: Lottie animations for empty states

### Key UI Components
- **UserCard**: Displays user information with avatar and favourite button
- **SearchBar**: Interactive search with real-time filtering
- **SortButton**: Toggle between A-Z and Z-A sorting
- **EmptyState**: Animated empty states with Lottie animations
- **ScrollToTopButton**: Floating button for quick navigation

## 📱 Screen Details

### HomeScreen
- Welcome message with app introduction
- Navigation overview with tab descriptions
- Ocean-themed emoji decoration

### SearchUserScreen
- Real-time search functionality
- Filter users by name or email
- Results count display
- Empty state with Lottie animation

### UserListScreen
- Complete user list display
- Sort functionality (A-Z/Z-A)
- Pull-to-refresh capability
- Scroll-to-top button
- User cards with favourite toggle

### UserDetailScreen
- Comprehensive user information display
- Avatar with user initial
- Address and company details
- Favourite toggle functionality
- Back navigation

### UserFavouriteScreen
- Display only favourited users
- Sort functionality
- Empty state for no favourites
- User interaction capabilities

## 🔄 API Integration

### Data Source
- **JSONPlaceholder API**: Free fake REST API for testing
- **Base URL**: `https://jsonplaceholder.typicode.com/`
- **Endpoint**: `/users` - Returns array of user objects

## 📄 License

This project is private and for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please refer to the project maintainers or the Expo documentation.

---

*Last Updated: November 2024*
*Version: 1.0.0*

