import { Stack, Tabs } from "expo-router"
import { Text } from "react-native"
import { observer } from "mobx-react-lite"
import { SuspenseView } from "/src/views/suspenseView.jsx"

const dummyPromise = new Promise(() => {});

export default observer(
function RootLayout() {
  /*
  if(!reactiveModel.ready) {
    return <SuspenseView promise={dummyPromise} />;
  }
  */
  return (
    <Tabs>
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

