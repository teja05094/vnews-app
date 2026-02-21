import React from "react";
import {
  View,
  Text,
  Image,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function HeroCarousel({ articles }) {
  if (!articles?.length) return null;

  return (
    <FlatList
      data={articles.slice(0, 5)}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => Linking.openURL(item.link)}
          activeOpacity={0.9}
        >
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <LinearGradient
              colors={["transparent", "#000"]}
              style={styles.overlay}
            />

            <View style={styles.textWrap}>
              {item.isBreaking && (
                <View style={styles.breaking}>
                  <Text style={styles.breakingText}>
                    BREAKING
                  </Text>
                </View>
              )}

              <Text numberOfLines={2} style={styles.title}>
                {item.title}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    width,
    height: 260,
  },
  image: {
    width: "100%",
    height: "100%",
resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    height: 120,
    width: "100%",
  },
  textWrap: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "900",
  },
  breaking: {
    backgroundColor: "#FFD54F",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 6,
  },
  breakingText: {
    fontWeight: "900",
    fontSize: 11,
  },
});
