import { createContext, useState, useContext } from "react"
import { View } from "react-native"
import { getColors } from "./colors"

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("dark");

    const toggleTheme = () => 
        setTheme((prev) => (prev === "light" ? "dark" : "light"))

    const colors = getColors(theme)

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
            <View style={{ flex: 1, backgroundColor: theme === "light" ? "#fff" : "#000" }}>
                {children}
            </View>
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    return useContext(ThemeContext)
}