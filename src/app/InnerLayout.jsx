import { Stack, Tabs } from "expo-router";
import { Text, View } from "react-native";
import { observer } from "mobx-react-lite";
import { useFonts } from "expo-font";
import { font } from "src/theme/metrics";
import { useTheme } from "src/theme/ThemeContext";
import { SuspenseView } from "/src/views/suspenseView";
import { SignInUpView } from "../views/signInUpView.jsx";
import { reactiveModel } from "../mobxReactiveModel.js";
import { ThemeToggleButton } from "./themeToggleButton.jsx";

const dummyPromise = new Promise(() => {});

export function InnerLayout() {
  const [fontsLoaded] = useFonts({
    Jacquard: require("src/assets/fonts/Jacquard24-Regular.ttf"),
    WinkyRough: require("src/assets/fonts/WinkyRough-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }
  // lock the app if user not inlogged
  if (!reactiveModel.user) {
    return <SignInUpView setCurrentUser={setUserACB} />;
  }

  const { colors } = useTheme();

  function setUserACB(user) {
    reactiveModel.setCurrentUser(user);
  }

  /*
  if(!reactiveModel.ready) {
    return <SuspenseView promise={dummyPromise} />;
  }
  */
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.cardInner,
        },
        tabBarLabelStyle: {
          fontFamily: font.text,
          fontSize: 16,
          fontWeight: "400",
        },
        headerRight: () => <ThemeToggleButton />,
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTitleStyle: {
          fontFamily: font.title,
          fontSize: 30,
          fontWeight: "400",
          color: colors.accent,
        },
        tabBarActiveTintColor: colors.textSecondary,
        tabBarInactiveTintColor: colors.textDisabled,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: function renderTabBarIconACB(focused) {
            return <Text style={{ color: focused ? "white" : "#cec7a2" }}>🏠</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="quest"
        options={{
          title: "Quest",
          tabBarIcon: function renderTabBarIconACB(focused) {
            return <Text style={{ color: focused ? "white" : "#cec7a2" }}>⚔️</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: function renderTabBarIconACB(focused) {
            return <Text style={{ color: focused ? "white" : "#cec7a2" }}>📅</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: "Inventory",
          tabBarIcon: function renderTabBarIconACB(focused) {
            return <Text style={{ color: focused ? "white" : "#cec7a2" }}>🎒</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: function renderTabBarIconACB(focused) {
            return <Text style={{ color: focused ? "white" : "#cec7a2" }}>👤</Text>;
          },
        }}
      />
    </Tabs>
  );
}
