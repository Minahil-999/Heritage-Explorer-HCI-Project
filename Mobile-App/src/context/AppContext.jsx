import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEYS = {
  users: 'he_mobile_users_v1',
  session: 'he_mobile_session_v1',
  favorites: 'he_mobile_favorites_v1',
  savedStories: 'he_mobile_saved_stories_v1',
  plans: 'he_mobile_plans_v1',
  settings: 'he_mobile_settings_v1',
};

const GUEST_USER = {
  id: 'guest-user',
  name: 'Guest User',
  email: 'guest@heritageexplorer.local',
  role: 'Guest Account',
  isGuest: true,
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
    // ignore storage errors
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const existing = readStorage(STORAGE_KEYS.users, []);
    return Array.isArray(existing) ? existing : [];
  });

  const [sessionId, setSessionId] = useState(() => {
    try {
      return (
        sessionStorage.getItem(STORAGE_KEYS.session) ||
        localStorage.getItem(STORAGE_KEYS.session) ||
        null
      );
    } catch {
      return null;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.favorites, null);
    return Array.isArray(saved) ? saved : [];
  });

  const [savedStories, setSavedStories] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.savedStories, null);
    return Array.isArray(saved) ? saved : [];
  });

  const [plans, setPlans] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.plans, null);
    return Array.isArray(saved) ? saved : [];
  });

  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, {
      largeText: false,
      highContrast: false,
      notifications: true,
    })
  );

  // Ephemeral UI feedback (toasts, confirmation modal, image lightbox)
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.favorites, favorites), [favorites]);
  useEffect(() => writeStorage(STORAGE_KEYS.savedStories, savedStories), [savedStories]);
  useEffect(() => writeStorage(STORAGE_KEYS.plans, plans), [plans]);
  useEffect(() => writeStorage(STORAGE_KEYS.settings, settings), [settings]);

  const currentUser =
    sessionId === GUEST_USER.id
      ? GUEST_USER
      : users.find((u) => u.id === sessionId) || null;

  const isGuest = Boolean(currentUser?.isGuest);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const requestConfirm = useCallback(
    ({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = true, onConfirm }) => {
      setConfirmState({ title, message, confirmLabel, cancelLabel, danger, onConfirm });
    },
    []
  );

  const closeConfirm = useCallback(() => setConfirmState(null), []);

  const openLightbox = useCallback((item) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  // Auth Actions
  const persistSession = useCallback((id, remember = true) => {
    setSessionId(id);
    try {
      if (remember) {
        localStorage.setItem(STORAGE_KEYS.session, id);
        sessionStorage.removeItem(STORAGE_KEYS.session);
      } else {
        sessionStorage.setItem(STORAGE_KEYS.session, id);
        localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch {
      // ignore
    }
  }, []);

  const registerUser = useCallback(
    ({ name, email, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        password,
        role: 'Heritage Explorer Member',
        isGuest: false,
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, newUser]);
      persistSession(newUser.id, true);
      showToast(`Welcome, ${newUser.name}! Account created.`, 'success');
      return { ok: true, user: newUser };
    },
    [users, persistSession, showToast]
  );

  const loginUser = useCallback(
    ({ email, password, remember = true }) => {
      const cleanEmail = email.trim().toLowerCase();
      const matched = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password
      );
      if (!matched) {
        return { ok: false, error: 'Invalid email or password. Please check and try again.' };
      }
      persistSession(matched.id, remember);
      showToast(`Welcome back, ${matched.name}!`, 'success');
      return { ok: true, user: matched };
    },
    [users, persistSession, showToast]
  );

  const loginAsGuest = useCallback(() => {
    persistSession(GUEST_USER.id, false);
    showToast('Exploring as Guest User', 'info');
    return { ok: true, user: GUEST_USER };
  }, [persistSession, showToast]);

  const logoutUser = useCallback(() => {
    const wasGuest = sessionId === GUEST_USER.id;
    setSessionId(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.session);
      sessionStorage.removeItem(STORAGE_KEYS.session);
    } catch {
      // ignore
    }
    showToast(
      wasGuest ? 'Exited Guest Mode.' : 'Signed out successfully.',
      'info'
    );
  }, [sessionId, showToast]);

  const updateProfile = useCallback(
    ({ name, email }) => {
      if (!currentUser || currentUser.isGuest) {
        return { ok: false, error: 'Create an account to edit profile details.' };
      }
      const cleanEmail = email.trim().toLowerCase();
      const taken = users.some(
        (u) => u.id !== currentUser.id && u.email.toLowerCase() === cleanEmail
      );
      if (taken) {
        return { ok: false, error: 'That email is already used by another account.' };
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id ? { ...u, name: name.trim(), email: cleanEmail } : u
        )
      );
      showToast('Profile updated!', 'success');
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
          showToast(`Removed ${siteName} from Favorites`, 'info');
          return prev.filter((id) => id !== siteId);
        }
        showToast(`Saved ${siteName} to Favorites`, 'success');
        return [...prev, siteId];
      });
    },
    [showToast]
  );

  const removeFavorite = useCallback(
    (siteId, siteName = 'Heritage site') => {
      setFavorites((prev) => prev.filter((id) => id !== siteId));
      showToast(`Removed ${siteName} from Favorites`, 'info');
    },
    [showToast]
  );

  // Saved Stories Actions
  const isStorySaved = useCallback((storyId) => savedStories.includes(storyId), [savedStories]);

  const toggleSavedStory = useCallback(
    (storyId, title = 'Story') => {
      setSavedStories((prev) => {
        const exists = prev.includes(storyId);
        if (exists) {
          showToast(`Removed "${title}" from saved stories`, 'info');
          return prev.filter((id) => id !== storyId);
        }
        showToast(`Saved "${title}" to read later`, 'success');
        return [...prev, storyId];
      });
    },
    [showToast]
  );

  const removeSavedStory = useCallback(
    (storyId, title = 'Story') => {
      setSavedStories((prev) => prev.filter((id) => id !== storyId));
      showToast(`Removed "${title}"`, 'info');
    },
    [showToast]
  );

  // Visit Planner CRUD
  const addPlan = useCallback(
    (planData) => {
      const newPlan = {
        ...planData,
        id: `plan-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setPlans((prev) => [newPlan, ...prev]);
      showToast('Visit plan added to itinerary', 'success');
      return newPlan;
    },
    [showToast]
  );

  const updatePlan = useCallback(
    (id, updatedData) => {
      setPlans((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, ...updatedData, updatedAt: new Date().toISOString() } : p
        )
      );
      showToast('Visit plan updated', 'success');
    },
    [showToast]
  );

  const deletePlan = useCallback(
    (id) => {
      setPlans((prev) => prev.filter((p) => p.id !== id));
      showToast('Visit plan deleted', 'info');
    },
    [showToast]
  );

  // Settings
  const updateSetting = useCallback(
    (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      showToast('Setting updated', 'success');
    },
    [showToast]
  );

  const resetLocalData = useCallback(() => {
    setFavorites([]);
    setSavedStories([]);
    setPlans([]);
    setSettings({ largeText: false, highContrast: false, notifications: true });
    showToast('Saved app data reset', 'info');
  }, [showToast]);

  const value = {
    users,
    currentUser,
    isGuest,
    favorites,
    savedStories,
    plans,
    settings,
    toasts,
    confirmState,
    lightboxItem,
    showToast,
    dismissToast,
    requestConfirm,
    closeConfirm,
    openLightbox,
    closeLightbox,
    registerUser,
    loginUser,
    loginAsGuest,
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
    updateSetting,
    resetLocalData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
