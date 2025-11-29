import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * theme: current applied theme ('light'|'dark'|'contrast')
 * setTheme(theme) - persist applied theme
 * previewTheme - temporary preview when hovering icons
 * setPreviewTheme(theme|null)
 */
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem("app_theme") || "light");
  const [previewTheme, setPreviewTheme] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (previewTheme) {
      document.documentElement.setAttribute("data-theme-preview", previewTheme);
    } else {
      document.documentElement.removeAttribute("data-theme-preview");
    }
  }, [previewTheme]);

  const applyTheme = (t) => {
    setTheme(t);
    localStorage.setItem("app_theme", t);
  };

  return (
    <ThemeContext.Provider value={{ theme, applyTheme, previewTheme, setPreviewTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
