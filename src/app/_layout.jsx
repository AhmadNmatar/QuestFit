import { Stack, Tabs } from "expo-router"
import { Text } from "react-native"
import { observer } from "mobx-react-lite"
import { useFonts } from "expo-font"
import { font } from "src/theme/metrics"
import { colors } from "src/theme/colors"
import { SuspenseView } from "/src/views/suspenseView"

const dummyPromise = new Promise(() => {});

export default observer(
function RootLayout() {

  const [fontsLoaded] = useFonts({
    Jacquard: require("src/assets/fonts/Jacquard24-Regular.ttf"),
    WinkyRough: require("src/assets/fonts/WinkyRough-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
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
          tabBarIcon: function renderTabBarIconACB() {return <Text></Text>},
        }}
      />
      <Tabs.Screen
        name="quest"
        options={{
          title: "Quest",
          tabBarIcon: function renderTabBarIconACB() {return <Text></Text>},
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: function renderTabBarIconACB() {return <Text></Text>},
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: "Inventory",
          tabBarIcon: function renderTabBarIconACB() {return <Text></Text>},
        }}
      />
    </Tabs>
  )
})

