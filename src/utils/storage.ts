import type { Theme } from "../theme";

const THEMES_KEY = "app_themes";
const ACTIVE_THEME_KEY = "active_theme";


export const saveThemes = (themes: Theme[]) => {
  localStorage.setItem(THEMES_KEY, JSON.stringify(themes));
};


export const loadThemes = (): Theme[] | null => {
  const data = localStorage.getItem(THEMES_KEY);

  if (!data) return null;

  return JSON.parse(data);
};


export const saveActiveTheme = (theme: Theme) => {
  localStorage.setItem(ACTIVE_THEME_KEY, JSON.stringify(theme));
};


export const loadActiveTheme = (): Theme | null => {
  const data = localStorage.getItem(ACTIVE_THEME_KEY);

  if (!data) return null;

  return JSON.parse(data);
};


export const clearThemeStorage = () => {
  localStorage.removeItem(THEMES_KEY);
  localStorage.removeItem(ACTIVE_THEME_KEY);
};