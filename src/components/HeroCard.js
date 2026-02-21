import React from "react";
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";

const FALLBACK =
  "https://via.placeholder.com/800x500/111827/FFD54F?text=VNews";

export default function HeroCard({ article }) {
  if (!article) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => Linking.openURL(article.link)}
      style={styles.container}
    >
      <ImageBackground
        source={{ uri: article.image || FALLBACK }}
        style={styles.image}
      >
        <View style={styles.overlay} />

        {/* Intelligence Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI RANKED</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{article.title}</Text>

          <Text style={styles.meta}>
            {article.source} • {article.publishedAgo}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 320,
    marginHorizontal: 16,
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 20,
  },
  image: {
    flex: 1,
    justifyContent: "flex-end",
resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  badge: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: "#FFD54F",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontWeight: "800",
    fontSize: 10,
  },
  content: {
    padding: 18,
  },
  title: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 30,
  },
  meta: {
    color: "#DDD",
    marginTop: 6,
    fontSize: 12,
  },
});
