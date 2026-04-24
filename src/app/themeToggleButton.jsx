import { Pressable, Text } from "react-native";
import { useTheme } from "../theme/ThemeContext"

export function ThemeToggleButton() {
    const { theme, toggleTheme } = useTheme()

    return (
        <Pressable
            onPress={toggleTheme}
            style={{ paddingHorizontal: 12, paddingVertical: 6 }}
        >
            <Text style={{ fontSize: 20 }}>
                {theme === "light" ? "🌙" : "☀️"}
            </Text>
        </Pressable>
    )
}