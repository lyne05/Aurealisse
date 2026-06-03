import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Header from "../../src/components/Header";
import { useApp } from "../../src/context/AppContext";
import { formatRupiah } from "../../src/utils/format";

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const day = days[date.getDay()];
  const tanggal = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}, ${tanggal} ${month} ${year} ${hours}:${minutes}`;
};

export default function HistoryDetail() {
  const { id } = useLocalSearchParams();
  const { history, darkMode } = useApp();

  const data = history.find((h) => h.id === id);

  if (!data) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Data not found</Text>
      </View>
    );
  }

  return (
    <View
      style={{ flex: 1, backgroundColor: darkMode ? "#121212" : "#F5F1E9" }}
    >
      <Header title="Detail" />

      <View style={{ padding: 15 }}>
        <TouchableOpacity
          style={[
            styles.backBtn,
            { backgroundColor: darkMode ? "#2F3E46" : "#3E2C23" },
          ]}
          onPress={() => router.push("/history")}
        >
          <Text style={{ color: "#fff" }}>Back</Text>
        </TouchableOpacity>

        <View
          style={[
            styles.card,
            { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
          ]}
        >
          <Text style={[styles.label, { color: darkMode ? "#fff" : "#000" }]}>
            Code: {data.id}
          </Text>

          <Text style={{ color: "#888", fontSize: 11, marginBottom: 12 }}>
            {formatDate(data.date)}
          </Text>

          <View
            style={{
              height: 1.5,
              backgroundColor: darkMode ? "#444" : "#aaa",
              marginBottom: 10,
            }}
          />

          <Text
            style={[styles.sectionTitle, { color: darkMode ? "#fff" : "#000" }]}
          >
            Products:
          </Text>

          {data.items.map((item) => (
            <View key={item.id} style={styles.productRow}>
              <Text style={{ color: darkMode ? "#ccc" : "#333" }}>
                {item.name} x{item.qty}
              </Text>
              <Text style={{ color: darkMode ? "#ccc" : "#333" }}>
                {formatRupiah(item.price * item.qty)}
              </Text>
            </View>
          ))}

          <View
            style={{
              height: 1.5,
              backgroundColor: darkMode ? "#444" : "#aaa",
              marginVertical: 10,
            }}
          />

          <Text
            style={{ fontWeight: "bold", color: darkMode ? "#fff" : "#000" }}
          >
            Total: {formatRupiah(data.total)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    padding: 15,
    borderRadius: 12,
  },
  label: {
    marginBottom: 4,
    fontWeight: "bold",
  },
  sectionTitle: {
    marginBottom: 6,
    fontWeight: "bold",
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
});
