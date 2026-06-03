import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { formatRupiah } from "../../src/utils/format";
import { useApp } from "../context/AppContext";

export default function ProductCard({ product }: any) {
  const { addToCart, toggleWishlist, wishlist, darkMode } = useApp();

  const isWishlisted = wishlist.some((p) => p.id === product.id);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
      ]}
    >
      <View style={styles.imageWrapper}>
        <Image source={product.image} style={styles.image} />
      </View>

      <Text
        style={{
          color: darkMode ? "#fff" : "#000",
          fontWeight: "bold",
          marginTop: 8,
          fontSize: 12,
        }}
        numberOfLines={1}
      >
        {product.name}
      </Text>

      <Text
        style={{
          color: darkMode ? "#ccc" : "#333",
          marginTop: 2,
          fontSize: 11,
        }}
      >
        {formatRupiah(product.price)}
      </Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.iconBtn,
            {
              backgroundColor: isWishlisted
                ? darkMode
                  ? "#3A5A70"
                  : "#C8A96A"
                : "transparent",
            },
          ]}
          onPress={() => toggleWishlist(product)}
        >
          <Ionicons
            name="star"
            size={16}
            color={isWishlisted ? "#fff" : "#999"}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.iconBtn,
            { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
          ]}
          onPress={() => addToCart(product)}
        >
          <Ionicons name="add" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, margin: 6, padding: 8, borderRadius: 12 },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
