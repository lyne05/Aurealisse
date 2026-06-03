import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import { Animated, FlatList, StyleSheet, Text, View } from "react-native";
import { RectButton } from "react-native-gesture-handler";
import Swipeable from "react-native-gesture-handler/Swipeable";
import Header from "../src/components/Header";
import { useApp } from "../src/context/AppContext";
import { formatRupiah } from "../src/utils/format";

function WishlistItem({ item, onDelete, onAddToCart, darkMode }: any) {
  const swipeableRef = useRef<any>(null);

  const handleDelete = () => {
    swipeableRef.current?.close();
    setTimeout(() => onDelete(item), 150);
  };

  const handleAddToCart = () => {
    swipeableRef.current?.close();
    setTimeout(() => onAddToCart(item), 150);
  };

  const renderLeftActions = (progress: any, dragX: any) => {
    const opacity = dragX.interpolate({
      inputRange: [0, 80],
      outputRange: [0, 1],
      extrapolate: "clamp",
    });

    return (
      <Animated.View style={[styles.actionWrapper, { opacity }]}>
        <RectButton
          style={[
            styles.action,
            {
              backgroundColor: darkMode ? "#2F3E46" : "#A98467",
            },
          ]}
          onPress={handleDelete}
        >
          <Ionicons name="trash-outline" size={22} color="#fff" />
        </RectButton>
      </Animated.View>
    );
  };

  const renderRightActions = (progress: any, dragX: any) => {
    const opacity = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [1, 0],
      extrapolate: "clamp",
    });

    return (
      <Animated.View style={[styles.actionWrapper, { opacity }]}>
        <RectButton
          style={[
            styles.action,
            {
              backgroundColor: darkMode ? "#3A5A70" : "#e6c65d",
            },
          ]}
          onPress={handleAddToCart}
        >
          <Ionicons name="cart-outline" size={22} color="#fff" />
        </RectButton>
      </Animated.View>
    );
  };

  return (
    <Swipeable
      ref={swipeableRef}
      friction={2}
      leftThreshold={40}
      rightThreshold={40}
      overshootLeft={false}
      overshootRight={false}
      renderLeftActions={renderLeftActions}
      renderRightActions={renderRightActions}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
        ]}
      >
        <Text style={[styles.name, { color: darkMode ? "#fff" : "#000" }]}>
          {item.name}
        </Text>

        <Text style={{ color: darkMode ? "#ccc" : "#333" }}>
          {formatRupiah(item.price)}
        </Text>
      </View>
    </Swipeable>
  );
}

export default function WishlistScreen() {
  const { wishlist, toggleWishlist, addToCart, darkMode } = useApp();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: darkMode ? "#121212" : "#F5F1E9",
      }}
    >
      <Header title="Wishlist" />

      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <WishlistItem
            item={item}
            onDelete={toggleWishlist}
            onAddToCart={(i: any) => {
              addToCart(i);
              toggleWishlist(i);
            }}
            darkMode={darkMode}
          />
        )}
        ListEmptyComponent={
          <Text style={{ color: darkMode ? "#fff" : "#000", marginTop: 20 }}>
            Wishlist is empty
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    height: 80,
    justifyContent: "center",
  },

  actionWrapper: {
    justifyContent: "center",
    marginBottom: 12,
    marginHorizontal: 8,
  },

  action: {
    width: 70,
    height: 80,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});
