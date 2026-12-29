import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

/**
 * Protects user-specific pages (Visit Planner, Favorites, Profile)
 * from unauthenticated access using our localStorage demonstration session.
 */
export default function ProtectedRoute({ children, pageName = 'this page' }) {
  const { currentUser } = useApp();
  const location = useLocation();

  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname + location.search,
          authNotice: `Please log in to access ${pageName}.`,
        }}
      />
    );
  }

  return children;
}
