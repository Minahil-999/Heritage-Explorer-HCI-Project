import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ToastContainer from './components/ToastContainer.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

import HomePage from './pages/HomePage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import PlaceDetailsPage from './pages/PlaceDetailsPage.jsx';
import InteractiveMapPage from './pages/InteractiveMapPage.jsx';
import VirtualTourPage from './pages/VirtualTourPage.jsx';
import StoriesPage from './pages/StoriesPage.jsx';
import VisitPlannerPage from './pages/VisitPlannerPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import ReviewsPage from './pages/ReviewsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

function NotFoundPage() {
  return (
    <div className="container section">
      <div className="empty-state">
        <div className="empty-state-icon">
          <Compass size={24} aria-hidden="true" />
        </div>
        <h1>Page Not Found</h1>
        <p>The page you requested does not exist. Return home to continue exploring.</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/place/:id" element={<PlaceDetailsPage />} />
          <Route path="/map" element={<InteractiveMapPage />} />
          <Route path="/virtual-tour" element={<VirtualTourPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/planner" element={<VisitPlannerPage />} />
          <Route path="/favorites" element={<ProfilePage />} />
          <Route path="/favorites/all" element={<FavoritesPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/profile" element={<Navigate to="/favorites" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <ToastContainer />
      <ConfirmDialog />
    </div>
  );
}
