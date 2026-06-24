import { createContext } from "react";
import type { Theme } from "../theme";

interface ThemeContextType {
  themes: Theme[];
  theme: Theme;

  setTheme: (theme: Theme) => void;

  updateTheme: (theme: Theme) => void;

  addTheme: (theme: Theme) => void;

  deleteTheme: (name: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export default ThemeContext;