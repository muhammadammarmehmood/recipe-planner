// hooks/useCuisinePreference.ts
// Manages the user's default cuisine preference.
// On first visit: returns null so the app can show the onboarding screen.
// After selection: persists to localStorage and returns the area string.

import { useState } from 'react';

const STORAGE_KEY = 'recipePal_defaultCuisine';

export function useCuisinePreference() {
  const stored = localStorage.getItem(STORAGE_KEY);

  // null = first visit, show onboarding
  const [preference, setPreference] = useState<string | null>(stored);

  const savePreference = (area: string) => {
    localStorage.setItem(STORAGE_KEY, area);
    setPreference(area);
  };

  const clearPreference = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPreference(null);
  };

  return { preference, savePreference, clearPreference };
}