import { Drawer } from "expo-router/drawer";
import "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Sidebar from "../src/components/Sidebar";
import { AppProvider } from "../src/context/AppContext";

function LayoutWithDrawer() {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: 260 },
      }}
      drawerContent={() => <Sidebar />}
    >
      <Drawer.Screen name="index" />
      <Drawer.Screen name="wishlist" />
      <Drawer.Screen name="profile" />
      <Drawer.Screen name="history/index" />
    </Drawer>
  );
}

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <LayoutWithDrawer />
      </AppProvider>
    </GestureHandlerRootView>
  );
}
