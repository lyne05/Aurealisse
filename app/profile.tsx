import { Image, StyleSheet, Text, View } from "react-native";
import Header from "../src/components/Header";
import { useApp } from "../src/context/AppContext";

export default function ProfileScreen() {
  const { darkMode } = useApp();

  return (
    <View
      style={{ flex: 1, backgroundColor: darkMode ? "#121212" : "#F5F1E9" }}
    >
      <Header title="Profile" />

      <View style={styles.content}>
        <View
          style={[
            styles.panel,
            {
              backgroundColor: darkMode ? "#2f3235" : "#E8D8C3",
              shadowColor: darkMode ? "#000" : "#b89a6a",
            },
          ]}
        >
          <Image
            source={require("../assets/images/Parfumes/Evelyne.jpeg")}
            style={styles.image}
          />

          <Text style={[styles.name, { color: darkMode ? "#fff" : "#000" }]}>
            Evelyne Natalie
          </Text>

          <Text style={[styles.nim, { color: darkMode ? "#ccc" : "#555" }]}>
            00000095285
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
  },
  panel: {
    alignItems: "center",
    borderRadius: 24,
    paddingHorizontal: 40,
    paddingVertical: 36,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 15,
    resizeMode: "cover",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 5,
  },
  nim: {
    marginTop: 6,
    fontSize: 16,
    opacity: 0.8,
  },
});
