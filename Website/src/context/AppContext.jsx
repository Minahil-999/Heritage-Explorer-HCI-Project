import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SAMPLE_REVIEWS } from '../data/sampleReviews.js';

const STORAGE_KEYS = {
  users: 'he_react_users_v1',
  session: 'he_react_session_v1',
  favorites: 'he_react_favorites_v1',
  savedStories: 'he_react_saved_stories_v1',
  plans: 'he_react_plans_v1',
  reviews: 'he_react_reviews_v1',
  reviewsSeeded: 'he_react_reviews_seeded_v2',
  quizHistory: 'he_react_quiz_history_v1',
  settings: 'he_react_settings_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Load registered users from localStorage, ignoring any legacy demo account
  const [users, setUsers] = useState(() => {
    const existing = readStorage(STORAGE_KEYS.users, []);
    if (!Array.isArray(existing)) return [];
    return existing.filter(
      (u) => u && u.id !== 'demo-user-01' && u.email?.toLowerCase() !== 'demo@heritageexplorer.pk'
    );
  });

  // Active session user ID (never auto-activates any legacy demo session)
  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const saved =
        sessionStorage.getItem(STORAGE_KEYS.session) ||
        localStorage.getItem(STORAGE_KEYS.session) ||
        null;
      if (!saved || saved === 'demo-user-01') {
        sessionStorage.removeItem(STORAGE_KEYS.session);
        localStorage.removeItem(STORAGE_KEYS.session);
        return null;
      }
      return saved;
    } catch {
      return null;
    }
  });

  const [favorites, setFavorites] = useState(() => readStorage(STORAGE_KEYS.favorites, []));
  const [savedStories, setSavedStories] = useState(() => readStorage(STORAGE_KEYS.savedStories, []));
  const [plans, setPlans] = useState(() => readStorage(STORAGE_KEYS.plans, []));
  const [reviews, setReviews] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.reviews, null);
    const existing = Array.isArray(saved) ? saved : [];
    const seeded = readStorage(STORAGE_KEYS.reviewsSeeded, false);

    if (seeded) {
      return existing;
    }

    const existingIds = new Set();
    const userSubmitted = existing.filter((r) => {
      if (!r || r.isDemo) return false;
      const id = String(r.id || '');
      if (id.startsWith('sample-rev-') || id.startsWith('demo-rev-')) return false;
      existingIds.add(id);
      return true;
    });
    const samplesToSeed = SAMPLE_REVIEWS.filter((sr) => !existingIds.has(sr.id));
    const merged = [...userSubmitted, ...samplesToSeed];
    writeStorage(STORAGE_KEYS.reviewsSeeded, true);
    writeStorage(STORAGE_KEYS.reviews, merged);
    return merged;
  });
  const [quizHistory, setQuizHistory] = useState(() => readStorage(STORAGE_KEYS.quizHistory, []));
  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, {
      largeText: false,
      emailUpdates: false,
      saveQuizHistory: true,
    })
  );

  // Ephemeral UI feedback state
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  // Persist slices to LocalStorage
  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.favorites, favorites), [favorites]);
  useEffect(() => writeStorage(STORAGE_KEYS.savedStories, savedStories), [savedStories]);
  useEffect(() => writeStorage(STORAGE_KEYS.plans, plans), [plans]);
  useEffect(() => writeStorage(STORAGE_KEYS.reviews, reviews), [reviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.quizHistory, quizHistory), [quizHistory]);
  useEffect(() => writeStorage(STORAGE_KEYS.settings, settings), [settings]);

  // Apply accessible text scaling on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('font-size-lg', Boolean(settings.largeText));
  }, [settings.largeText]);

  const currentUser = users.find((u) => u.id === currentUserId) || null;

  // Toast notifications (Visibility of System Status)
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3800);
    },
    []
  );

  // Accessible Confirmation Dialog (Error Prevention)
  const requestConfirm = useCallback(({ title, message, confirmLabel = 'Confirm', danger = true, onConfirm }) => {
    setConfirmState({ title, message, confirmLabel, danger, onConfirm });
  }, []);

  const closeConfirm = useCallback(() => setConfirmState(null), []);

  // Auth Actions
  const registerUser = useCallback(
    ({ name, email, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with this email address is already registered.' };
      }
      const newUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        password,
        role: 'Heritage Explorer Member',
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUserId(newUser.id);
      try {
        localStorage.setItem(STORAGE_KEYS.session, newUser.id);
        sessionStorage.removeItem(STORAGE_KEYS.session);
      } catch {
        // ignore
      }
      showToast(`Account created successfully! Welcome, ${newUser.name}!`, 'success');
      return { ok: true, user: newUser };
    },
    [users, showToast]
  );

  const loginUser = useCallback(
    ({ email, password, remember = true }) => {
      const cleanEmail = email.trim().toLowerCase();
      const matched = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password
      );
      if (!matched) {
        return { ok: false, error: 'Invalid email address or password. Please try again.' };
      }
      setCurrentUserId(matched.id);
      try {
        if (remember) {
          localStorage.setItem(STORAGE_KEYS.session, matched.id);
          sessionStorage.removeItem(STORAGE_KEYS.session);
        } else {
          sessionStorage.setItem(STORAGE_KEYS.session, matched.id);
          localStorage.removeItem(STORAGE_KEYS.session);
        }
      } catch {
        // ignore
      }
      showToast(`Welcome back, ${matched.name}!`, 'success');
      return { ok: true, user: matched };
    },
    [users, showToast]
  );

  const logoutUser = useCallback(() => {
    setCurrentUserId(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.session);
      sessionStorage.removeItem(STORAGE_KEYS.session);
    } catch {
      // ignore
    }
    showToast('You have been logged out. Your saved account data remains intact.', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    ({ name, email }) => {
      if (!currentUser) return { ok: false, error: 'No active account session found.' };
      const cleanEmail = email.trim().toLowerCase();
      const emailTaken = users.some(
        (u) => u.id !== currentUser.id && u.email.toLowerCase() === cleanEmail
      );
      if (emailTaken) {
        return { ok: false, error: 'That email address is already used by another account.' };
      }
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, name: name.trim(), email: cleanEmail } : u))
      );
      showToast('Profile details updated and saved locally.', 'success');
      return { ok: true };
    },
    [currentUser, users, showToast]
  );

  // Favorites Actions
  const isFavorite = useCallback((siteId) => favorites.includes(siteId), [favorites]);

  const toggleFavorite = useCallback(
    (siteId, siteName = 'Heritage site') => {
      setFavorites((prev) => {
        const exists = prev.includes(siteId);
        if (exists) {
          showToast(`Removed ${siteName} from Favorites.`, 'info');
          return prev.filter((id) => id !== siteId);
        }
        showToast(`Saved ${siteName} to Favorites!`, 'success');
        return [...prev, siteId];
      });
    },
    [showToast]
  );

  const removeFavorite = useCallback(
    (siteId, siteName = 'Heritage site') => {
      setFavorites((prev) => prev.filter((id) => id !== siteId));
      showToast(`Removed ${siteName} from Favorites.`, 'info');
    },
    [showToast]
  );

  // Saved Stories Actions
  const isStorySaved = useCallback((storyId) => savedStories.includes(storyId), [savedStories]);

  const toggleSavedStory = useCallback(
    (storyId, storyTitle = 'Story') => {
      setSavedStories((prev) => {
        const exists = prev.includes(storyId);
        if (exists) {
          showToast(`Removed "${storyTitle}" from Saved Stories.`, 'info');
          return prev.filter((id) => id !== storyId);
        }
        showToast(`Saved "${storyTitle}" to your Favorites!`, 'success');
        return [...prev, storyId];
      });
    },
    [showToast]
  );

  const removeSavedStory = useCallback(
    (storyId, storyTitle = 'Story') => {
      setSavedStories((prev) => prev.filter((id) => id !== storyId));
      showToast(`Removed "${storyTitle}" from Saved Stories.`, 'info');
    },
    [showToast]
  );

  // Visit Planner Actions
  const addPlan = useCallback(
    (planData) => {
      const newPlan = {
        ...planData,
        id: `plan-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setPlans((prev) => [newPlan, ...prev]);
      showToast('Visit plan saved to your itinerary!', 'success');
      return newPlan;
    },
    [showToast]
  );

  const updatePlan = useCallback(
    (id, updatedData) => {
      setPlans((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updatedData, updatedAt: new Date().toISOString() } : p))
      );
      showToast('Visit plan updated successfully.', 'success');
    },
    [showToast]
  );

  const deletePlan = useCallback(
    (id) => {
      setPlans((prev) => prev.filter((p) => p.id !== id));
      showToast('Visit plan deleted.', 'info');
    },
    [showToast]
  );

  // Reviews & Ratings Actions
  const addReview = useCallback(
    ({ siteId, author, rating, text }) => {
      const cleanAuthor = (author || '').trim() || currentUser?.name || 'Anonymous Visitor';
      const newReview = {
        id: `rev-${Date.now()}`,
        siteId,
        userId: currentUser?.id || null,
        author: cleanAuthor,
        rating: Number(rating),
        text: text.trim(),
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [newReview, ...prev]);
      showToast('Thank you! Your review has been submitted.', 'success');
      return newReview;
    },
    [currentUser, showToast]
  );

  const updateReview = useCallback(
    (id, { siteId, author, rating, text }) => {
      const cleanAuthor = (author || '').trim() || currentUser?.name || 'Anonymous Visitor';
      setReviews((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                siteId,
                author: cleanAuthor,
                rating: Number(rating),
                text: text.trim(),
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      showToast('Your review has been updated.', 'success');
    },
    [currentUser, showToast]
  );

  const deleteReview = useCallback(
    (id) => {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      showToast('Review deleted.', 'info');
    },
    [showToast]
  );

  // Quiz History Actions
  const recordQuizAttempt = useCallback(
    ({ score, total }) => {
      if (!settings.saveQuizHistory) return;
      const attempt = {
        id: `quiz-${Date.now()}`,
        score,
        total,
        percentage: Math.round((score / total) * 100),
        completedAt: new Date().toISOString(),
      };
      setQuizHistory((prev) => [attempt, ...prev].slice(0, 20));
    },
    [settings.saveQuizHistory]
  );

  // Settings
  const updateSetting = useCallback(
    (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      showToast('Preference saved.', 'success');
    },
    [showToast]
  );

  // Reset local demo data (retains demo account)
  const resetDemoData = useCallback(() => {
    setFavorites([]);
    setSavedStories([]);
    setPlans([]);
    setQuizHistory([]);
    setSettings({ largeText: false, emailUpdates: false, saveQuizHistory: true });
    showToast('Local demonstration data has been reset to defaults.', 'info');
  }, [showToast]);

  const value = {
    users,
    currentUser,
    favorites,
    savedStories,
    plans,
    reviews,
    quizHistory,
    settings,
    toasts,
    confirmState,
    showToast,
    dismissToast,
    requestConfirm,
    closeConfirm,
    registerUser,
    loginUser,
    logoutUser,
    updateProfile,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    isStorySaved,
    toggleSavedStory,
    removeSavedStory,
    addPlan,
    updatePlan,
    deletePlan,
    addReview,
    updateReview,
    deleteReview,
    recordQuizAttempt,
    updateSetting,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
