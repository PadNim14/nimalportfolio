import { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'portfolioViewMode';
const DEFAULT_MODE = 'default';

const ViewModeContext = createContext(null);

export function ViewModeProvider({ children }) {
  const [viewMode, setViewModeState] = useState(
    () => localStorage.getItem(STORAGE_KEY) || DEFAULT_MODE
  );

  const setViewMode = useCallback((mode) => {
    localStorage.setItem(STORAGE_KEY, mode);
    setViewModeState(mode);
  }, []);

  return (
    <ViewModeContext.Provider value={{ viewMode, setViewMode }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}
