import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useApp } from "../context/AppContext";

export default function Sidebar() {
  const { darkMode, toggleTheme } = useApp();
  const pathname = usePathname();

  const menu = [
    { label: "Wishlist", path: "/wishlist", icon: "star" },
    { label: "History", path: "/history", icon: "time" },
    { label: "Profile", path: "/profile", icon: "person" },
  ];

  return (
    <View
      style={[
        styles.drawer,
        { backgroundColor: darkMode ? "#121212" : "#F5EFE6" },
      ]}
    >
      <Text style={[styles.logo, { color: darkMode ? "#fff" : "#3E2C23" }]}>
        Aurealisse
      </Text>

      <View
        style={[
          styles.menuWrapper,
          { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
        ]}
      >
        {menu.map((item, index) => {
          const active = pathname.startsWith(item.path);

          return (
            <TouchableOpacity
              key={item.path}
              style={[
                styles.menuItem,
                index !== menu.length - 1 && {
                  borderBottomWidth: 1.5,
                  borderBottomColor: darkMode ? "#121212" : "#F5EFE6",
                },
              ]}
              onPress={() => router.replace(item.path as any)}
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={
                  active
                    ? darkMode
                      ? "#3A5A70"
                      : "#C8A96A"
                    : darkMode
                      ? "#fff"
                      : "#3E2C23"
                }
                style={styles.menuIcon}
              />

              <Text
                style={[
                  styles.menuText,
                  {
                    color: active
                      ? darkMode
                        ? "#3A5A70"
                        : "#C8A96A"
                      : darkMode
                        ? "#fff"
                        : "#000",
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.switchRow}>
        <Text
          style={{
            color: darkMode ? "#fff" : "#000",
            fontSize: 15,
            fontWeight: "500",
          }}
        >
          Dark Mode
        </Text>
        <Switch value={darkMode} onValueChange={toggleTheme} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
    paddingTop: 20,
  },
  logo: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
    paddingHorizontal: 20,
  },
  menuWrapper: {
    width: "100%",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  menuIcon: {
    marginRight: 12,
  },
  menuText: {
    fontSize: 17,
    fontWeight: "bold",
  },
  switchRow: {
    marginTop: 40,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
