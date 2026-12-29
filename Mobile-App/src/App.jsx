import React from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { NavigationProvider, useNav, PRIMARY_TABS, AUTH_SCREENS } from './context/NavigationContext.jsx';
import PhoneFrame from './components/PhoneFrame.jsx';
import BottomNav from './components/BottomNav.jsx';
import { ToastHost, ConfirmModal, LightboxModal } from './components/Overlays.jsx';
import WelcomeScreen from './screens/WelcomeScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import SignUpScreen from './screens/SignUpScreen.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import ExploreScreen from './screens/ExploreScreen.jsx';
import PlaceDetailsScreen from './screens/PlaceDetailsScreen.jsx';
import MapScreen from './screens/MapScreen.jsx';
import VirtualTourScreen from './screens/VirtualTourScreen.jsx';
import StoriesScreen from './screens/StoriesScreen.jsx';
import PlannerScreen from './screens/PlannerScreen.jsx';
import FavoritesScreen from './screens/FavoritesScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';
import { SettingsScreen, AboutScreen } from './screens/SettingsScreen.jsx';

function MobileAppRouter() {
  const { settings } = useApp();
  const { current, direction, renderKey } = useNav();

  const screen = current.screen;
  const isAuthScreen = AUTH_SCREENS.includes(screen);
  const showBottomNav = PRIMARY_TABS.includes(screen);

  // Choose status bar contrast matching active screen header
  const lightStatusScreens = ['welcome', 'home', 'explore', 'map', 'favorites', 'profile', 'place', 'tour', 'stories', 'planner', 'settings', 'about'];
  const statusBarTone = lightStatusScreens.includes(screen) ? 'light' : 'dark';

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'login':
        return <LoginScreen />;
      case 'signup':
        return <SignUpScreen />;
      case 'home':
        return <HomeScreen />;
      case 'explore':
        return <ExploreScreen />;
      case 'place':
        return <PlaceDetailsScreen />;
      case 'map':
        return <MapScreen />;
      case 'tour':
        return <VirtualTourScreen />;
      case 'stories':
        return <StoriesScreen />;
      case 'planner':
        return <PlannerScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'about':
        return <AboutScreen />;
      default:
        return isAuthScreen ? <WelcomeScreen /> : <HomeScreen />;
    }
  };

  const animClass =
    direction === 'forward'
      ? 'nav-anim-forward'
      : direction === 'back'
      ? 'nav-anim-back'
      : direction === 'tab'
      ? 'nav-anim-tab'
      : '';

  return (
    <PhoneFrame statusBarTone={statusBarTone}>
      <div
        className={`mobile-app-shell ${settings.largeText ? 'is-large-text' : ''} ${settings.highContrast ? 'is-high-contrast' : ''}`}
      >
        <div key={renderKey} className={`screen-stage ${animClass}`}>
          {renderScreen()}
        </div>

        {showBottomNav && <BottomNav />}

        <ToastHost />
        <ConfirmModal />
        <LightboxModal />
      </div>
    </PhoneFrame>
  );
}

function AppWithNav() {
  const { currentUser } = useApp();
  return (
    <NavigationProvider isAuthenticated={Boolean(currentUser)}>
      <MobileAppRouter />
    </NavigationProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppWithNav />
    </AppProvider>
  );
}
