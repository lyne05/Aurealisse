import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useApp } from "../context/AppContext";

export default function Header({ title }: any) {
  const { cart, darkMode } = useApp();
  const navigation = useNavigation();

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const displayQty = totalQty > 99 ? "99+" : totalQty;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#1E1E1E" : "#C8A96A" },
      ]}
    >
      <TouchableOpacity
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      >
        <Ionicons name="menu" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity onPress={() => router.push("/cart")}>
        <View style={styles.cartWrapper}>
          <Ionicons name="cart-outline" size={24} color="#fff" />
          {totalQty > 0 && (
            <View
              style={[
                styles.badge,
                {
                  backgroundColor: darkMode ? "#3A5A70" : "#A98467",
                  borderColor: darkMode ? "#3A5A70" : "#C8A96A",
                },
              ]}
            >
              <Text style={styles.badgeText}>{displayQty}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  cartWrapper: {
    position: "relative",
    transform: [{ translateX: -12 }],
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "center",
  },
});
