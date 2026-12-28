import { useState, useCallback, useMemo, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({children}){

    const [theme, setTheme] = useState("dark");

    const toggleTheme = useCallback(
        () => setTheme((t) => (t === "dark" ? "light" : "dark")),
        []
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme]);

    const value = useMemo(() => ({theme, toggleTheme}), [theme,toggleTheme]);

    return <ThemeContext value={value}>
                {children}
            </ThemeContext>
}