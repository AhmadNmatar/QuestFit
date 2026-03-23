import { Platform } from "react-native";

// Platform specific UI
export function getCardStyle() {
    const style= {
        padding: 8,
        borderRadius: 8,
    }

    if(Platform.OS === "ios") {
        return {
            ...style,
            borderWidth: 1,
            borderColor: "#ccc",
        };
    }

    if(Platform.OS === "android") {
        return {
            ...style,
            boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
        };
    }

    return {
        ...style,
        borderWidth: 1,
        borderColor: "#0f103f",
        boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
    };
}