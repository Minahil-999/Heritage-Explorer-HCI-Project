import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const NavigationContext = createContext(null);

export const PRIMARY_TABS = ['home', 'explore', 'map', 'favorites', 'profile'];
export const AUTH_SCREENS = ['welcome', 'login', 'signup'];

function buildHash(route) {
  const params = new URLSearchParams();
  if (route.params) {
    Object.entries(route.params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
    });
  }
  const qs = params.toString();
  return `#/${route.screen}${qs ? `?${qs}` : ''}`;
}

function parseHash() {
  const raw = window.location.hash || '';
  if (!raw.startsWith('#/')) return null;
  const trimmed = raw.slice(2);
  const [screenPart, qsPart] = trimmed.split('?');
  const screen = screenPart || 'welcome';
  const params = {};
  if (qsPart) {
    const sp = new URLSearchParams(qsPart);
    sp.forEach((v, k) => {
      params[k] = v;
    });
  }
  return { screen, params };
}

export function NavigationProvider({ isAuthenticated, children }) {
  const getInitialRoute = () => {
    const parsed = parseHash();
    if (isAuthenticated) {
      if (parsed && !AUTH_SCREENS.includes(parsed.screen)) return parsed;
      return { screen: 'home', params: {} };
    }
    if (parsed && AUTH_SCREENS.includes(parsed.screen)) return parsed;
    return { screen: 'welcome', params: {} };
  };

  const [stack, setStack] = useState(() => [getInitialRoute()]);
  const [direction, setDirection] = useState('none');
  const [renderKey, setRenderKey] = useState(0);
  const prevAuthRef = useRef(isAuthenticated);
  const isPoppingRef = useRef(false);

  const current = stack[stack.length - 1] || {
    screen: isAuthenticated ? 'home' : 'welcome',
    params: {},
  };

  // Sync URL hash with top of stack
  useEffect(() => {
    const nextHash = buildHash(current);
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    if (window.location.hash !== nextHash) {
      try {
        window.history.pushState({ route: current }, '', nextHash);
      } catch {
        window.location.hash = nextHash;
      }
    }
  }, [current]);

  // Respond to auth state transitions cleanly
  useEffect(() => {
    const wasAuth = prevAuthRef.current;
    prevAuthRef.current = isAuthenticated;
    if (wasAuth === isAuthenticated) return;

    if (isAuthenticated) {
      const target = { screen: 'home', params: {} };
      setDirection('forward');
      setStack([target]);
      setRenderKey((k) => k + 1);
      try {
        window.history.replaceState({ route: target }, '', buildHash(target));
      } catch {
        window.location.hash = buildHash(target);
      }
    } else {
      const target = { screen: 'welcome', params: {} };
      setDirection('back');
      setStack([target]);
      setRenderKey((k) => k + 1);
      try {
        window.history.replaceState({ route: target }, '', buildHash(target));
      } catch {
        window.location.hash = buildHash(target);
      }
    }
  }, [isAuthenticated]);

  // Support browser / Android hardware Back button
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseHash();
      if (!parsed) return;

      // Guard routes based on authentication
      if (!isAuthenticated && !AUTH_SCREENS.includes(parsed.screen)) {
        const fallback = { screen: 'welcome', params: {} };
        setDirection('back');
        setStack([fallback]);
        setRenderKey((k) => k + 1);
        return;
      }
      if (isAuthenticated && AUTH_SCREENS.includes(parsed.screen)) {
        const fallback = { screen: 'home', params: {} };
        setDirection('back');
        setStack([fallback]);
        setRenderKey((k) => k + 1);
        return;
      }

      isPoppingRef.current = true;
      setDirection('back');
      setStack((prev) => {
        if (prev.length > 1) {
          const prevEntry = prev[prev.length - 2];
          if (prevEntry.screen === parsed.screen) {
            return prev.slice(0, -1);
          }
        }
        return [parsed];
      });
      setRenderKey((k) => k + 1);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [isAuthenticated]);

  const navigate = useCallback((screen, params = {}, options = {}) => {
    const { replace = false } = options;
    setDirection(replace ? 'tab' : 'forward');
    setStack((prev) => {
      const next = { screen, params };
      if (replace) {
        return [...prev.slice(0, -1), next];
      }
      return [...prev, next];
    });
    setRenderKey((k) => k + 1);
  }, []);

  const switchTab = useCallback((tabScreen, params = {}) => {
    if (!PRIMARY_TABS.includes(tabScreen)) return;
    setDirection('tab');
    setStack((prev) => {
      const top = prev[prev.length - 1];
      const next = { screen: tabScreen, params };
      // If tapping same tab with same params, keep stack as-is
      if (
        top &&
        top.screen === tabScreen &&
        JSON.stringify(top.params || {}) === JSON.stringify(params || {})
      ) {
        return prev;
      }
      // If returning to Home directly from another primary screen, reset stack cleanly to home
      if (tabScreen === 'home' && Object.keys(params).length === 0) {
        return [next];
      }
      // Preserve real navigation history (capped to prevent unbounded growth)
      const trimmed = prev.length >= 20 ? prev.slice(prev.length - 19) : prev;
      return [...trimmed, next];
    });
    setRenderKey((k) => k + 1);
  }, []);

  const goBack = useCallback(
    (fallbackScreen) => {
      setDirection('back');
      setStack((prev) => {
        if (prev.length > 1) {
          return prev.slice(0, -1);
        }
        const safeFallback = fallbackScreen || (isAuthenticated ? 'home' : 'welcome');
        return [{ screen: safeFallback, params: {} }];
      });
      setRenderKey((k) => k + 1);
    },
    [isAuthenticated]
  );

  const canGoBack =
    stack.length > 1 ||
    (isAuthenticated ? current.screen !== 'home' : current.screen !== 'welcome');

  return (
    <NavigationContext.Provider
      value={{
        current,
        stack,
        direction,
        renderKey,
        canGoBack,
        navigate,
        switchTab,
        goBack,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNav() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNav must be used inside NavigationProvider');
  return ctx;
}
