import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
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

export default function HistoryScreen() {
  const { history, darkMode } = useApp();
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState<"AZ" | "ZA">("AZ");
  const [showFilter, setShowFilter] = useState(false);

  const filtered = history
    .filter((h) => h.id.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortType === "AZ" ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id),
    );

  return (
    <View
      style={{ flex: 1, backgroundColor: darkMode ? "#121212" : "#F5F1E9" }}
    >
      <Header title="History" />

      <View style={{ padding: 15 }}>
        <TextInput
          placeholder="Search Transaction ID..."
          placeholderTextColor={darkMode ? "#888" : "#999"}
          value={search}
          onChangeText={setSearch}
          style={[
            styles.input,
            {
              backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3",
              color: darkMode ? "#fff" : "#000",
            },
          ]}
        />

        <TouchableOpacity
          style={[
            styles.filterBtn,
            { backgroundColor: darkMode ? "#2F3E46" : "#3E2C23" },
          ]}
          onPress={() => setShowFilter(!showFilter)}
        >
          <Text style={{ color: "#fff" }}>Filter</Text>
        </TouchableOpacity>

        {showFilter && (
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tab,
                {
                  backgroundColor:
                    sortType === "AZ"
                      ? darkMode
                        ? "#2F3E46"
                        : "#3E2C23"
                      : "transparent",
                  borderColor: darkMode ? "#2F3E46" : "#3E2C23",
                },
              ]}
              onPress={() => setSortType("AZ")}
            >
              <Text style={{ color: sortType === "AZ" ? "#fff" : "#999" }}>
                A-Z
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tab,
                {
                  backgroundColor:
                    sortType === "ZA"
                      ? darkMode
                        ? "#2F3E46"
                        : "#3E2C23"
                      : "transparent",
                  borderColor: darkMode ? "#2F3E46" : "#3E2C23",
                },
              ]}
              onPress={() => setSortType("ZA")}
            >
              <Text style={{ color: sortType === "ZA" ? "#fff" : "#999" }}>
                Z-A
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
            ]}
          >
            <Text style={{ color: darkMode ? "#fff" : "#000" }}>
              <Text style={{ fontWeight: "bold" }}>Code: {item.id}</Text>
            </Text>

            <Text style={{ color: darkMode ? "#ccc" : "#333", marginTop: 4 }}>
              Total: {formatRupiah(item.total)}
            </Text>

            <Text style={{ color: "#888", fontSize: 11, marginTop: 6 }}>
              {formatDate(item.date)}
            </Text>

            <TouchableOpacity
              style={[
                styles.detailBtn,
                { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
              ]}
              onPress={() => router.push(`/history/${item.id}`)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Detail</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  filterBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
  },
  tabContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  card: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  detailBtn: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
});
