import React from 'react';
import { Home, Compass, Map as MapIcon, Heart, User } from 'lucide-react';
import { useNav } from '../context/NavigationContext.jsx';
import { useApp } from '../context/AppContext.jsx';

const TABS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'explore', label: 'Explore', Icon: Compass },
  { id: 'map', label: 'Map', Icon: MapIcon },
  { id: 'favorites', label: 'Saved', Icon: Heart },
  { id: 'profile', label: 'Profile', Icon: User },
];

export default function BottomNav() {
  const { current, switchTab } = useNav();
  const { favorites, savedStories, plans } = useApp();

  const savedCount = favorites.length + savedStories.length + plans.length;

  return (
    <nav className="bottom-nav" aria-label="App navigation">
      {TABS.map(({ id, label, Icon }) => {
        const active =
          current.screen === id ||
          (id === 'explore' && current.screen === 'place') ||
          (id === 'profile' && (current.screen === 'settings' || current.screen === 'about'));
        return (
          <button
            key={id}
            type="button"
            className={`bottom-tab ${active ? 'is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => switchTab(id)}
          >
            <span className="bottom-tab-icon-wrap">
              <Icon
                size={21}
                strokeWidth={active ? 2.3 : 1.85}
                fill={id === 'favorites' && active ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              {id === 'favorites' && savedCount > 0 && (
                <span className="bottom-tab-badge" aria-label={`${savedCount} saved items`}>
                  {savedCount > 9 ? '9+' : savedCount}
                </span>
              )}
            </span>
            <span className="bottom-tab-label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
