import { useState } from "react";
import { Dimensions, FlatList, Image, StyleSheet, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import Header from "../src/components/Header";
import ProductCard from "../src/components/ProductCard";
import { useApp } from "../src/context/AppContext";
import { banners, products } from "../src/data/products";

const width = Dimensions.get("window").width;
const CAROUSEL_WIDTH = width >= 600 ? width * 0.5 : width * 0.92;
const CAROUSEL_HEIGHT = CAROUSEL_WIDTH * (9 / 16);
const numCols = width >= 600 ? 4 : 2;

export default function HomeScreen() {
  const { darkMode } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View
      style={{ flex: 1, backgroundColor: darkMode ? "#121212" : "#F5F1E9" }}
    >
      <Header title="Aurealisse" />

      <View style={styles.carouselWrapper}>
        <Carousel
          width={CAROUSEL_WIDTH}
          height={CAROUSEL_HEIGHT}
          data={banners}
          autoPlay
          autoPlayInterval={3000}
          scrollAnimationDuration={800}
          pagingEnabled
          enabled
          onSnapToItem={(index) => setActiveIndex(index)}
          renderItem={({ item }) => (
            <Image source={item} style={styles.banner} />
          )}
        />
      </View>

      <View style={styles.dots}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                width: index === activeIndex ? 20 : 8,
                backgroundColor:
                  index === activeIndex
                    ? darkMode
                      ? "#3A5A70"
                      : "#C8A96A"
                    : "#ccc",
              },
            ]}
          />
        ))}
      </View>

      <FlatList
        data={products}
        numColumns={numCols}
        key={numCols}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 6 }}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  carouselWrapper: {
    alignItems: "center",
    marginTop: 12,
  },
  banner: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
