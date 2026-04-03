import { Stack, Tabs } from "expo-router"
import { Text, View } from "react-native"
import { observer } from "mobx-react-lite"
import { useFonts } from "expo-font"
import { font } from "src/theme/metrics.js"
import { SuspenseView } from "/src/views/suspenseView.jsx"
import { SignInUpView } from "../views/signInUpView.jsx"
import { reactiveModel } from "../mobxReactiveModel.js"

const dummyPromise = new Promise(() => {});

export default observer(
function RootLayout() {

  const [fontsLoaded] = useFonts({
    Jacquard: require("src/assets/fonts/Jacquard24-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }
  // lock the app if user not inlogged
  if (!reactiveModel.user) {
    return <SignInUpView setCurrentUser={() => {}} />;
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
          backgroundColor: "#384436",
        },
        tabBarLabelStyle: {
          fontFamily: font.family,
          fontSize: 16,
          fontWeight: "400",
        },
        headerStyle: {
          backgroundColor: "#e6e7a9",
        },
        headerTitleStyle: {
          fontFamily: font.family,
          fontSize: 30,
          fontWeight: "400",
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#cec7a2",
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
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: function renderTabBarIconACB() {return <Text></Text>},
        }}
      />
    </Tabs>
  )
})

