import { useEffect, useState, type ReactNode } from "react";
import ThemeContext from "../context/ThemeContext";
import { themes as defaultThemes, type Theme } from "../theme";
import { loadThemes, loadActiveTheme, saveThemes, saveActiveTheme } from "../utils/storage";

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [themes, setThemes] = useState<Theme[]>(() => {
        return loadThemes() ?? defaultThemes
    });

    const [theme, setTheme] = useState<Theme>(() => {
        return loadActiveTheme() ?? defaultThemes[0]
    });

    useEffect(() => {
        Object.entries(theme.colors).forEach(([key, value]) => {
            document.documentElement.style.setProperty(
                `--theme-${key}`,
                value
            );
        });
    }, [theme]);

    useEffect(() => {
        saveThemes(themes)
    }, [themes])

    useEffect(() => {
        saveActiveTheme(theme)
    }, [theme])

    const updateTheme = (updatedTheme: Theme) => {
        setThemes((prev) =>
            prev.map((item) =>
                item.name === updatedTheme.name ? updatedTheme : item
            )
        );

        if (theme.name === updatedTheme.name) {
            setTheme(updatedTheme);
        }
    };

    const addTheme = (newTheme: Theme) => {
        setThemes((prev) => [...prev, newTheme]);
    };

    const deleteTheme = (name: string) => {
        setThemes((prev) => prev.filter((item) => item.name !== name));

        if (theme.name === name && themes.length > 1) {
            const nextTheme = themes.find((item) => item.name !== name);

            if (nextTheme) {
                setTheme(nextTheme);
            }
        }
    };

    return (
        <ThemeContext.Provider
            value={{
                themes,
                theme,
                setTheme,
                updateTheme,
                addTheme,
                deleteTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};