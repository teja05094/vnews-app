import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const FALLBACK =
  "https://via.placeholder.com/800x500/111827/FFD54F?text=VNews";

export default function NewsCard({ article, premium, height }) {
  if (!article || !height) return null;

  const {
    title,
    description,
    image,
    link,
    source,
    publishedAgo,
  } = article;

  const imageHeight = Math.floor(height * 0.4);
  const contentHeight = height - imageHeight;

  return (
    <View style={[styles.container, { height }]}>

      {/* IMAGE 40% */}
      <View style={{ height: imageHeight }}>
        <Image
          source={{ uri: image || FALLBACK }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* CONTENT 60% */}
      <View style={[styles.content, { height: contentHeight }]}>

        <Text style={styles.source}>
          {source} • {publishedAgo}
        </Text>

        <Text style={[styles.title, premium && styles.premiumTitle]}>
          {title}
        </Text>

        <View style={styles.summaryWrapper}>
          <Text style={styles.summary}>
            {description}
          </Text>

          {/* PREMIUM FADE OVERLAY */}
          <LinearGradient
            colors={["transparent", "#0B0F1A"]}
            style={styles.fade}
            pointerEvents="none"
          />
        </View>

        {link && (
          <TouchableOpacity
            onPress={() => Linking.openURL(link)}
            activeOpacity={0.8}
            style={styles.readWrapper}
          >
            <Text style={styles.readLink}>
              Continue Reading →
            </Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#0B0F1A",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 20,
    justifyContent: "space-between",
  },

  source: {
    color: "#FFD54F",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 0.4,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 10,
    lineHeight: 30,
  },

  premiumTitle: {
    fontSize: 26,
    lineHeight: 34,
  },

  summaryWrapper: {
    position: "relative",
    marginTop: 16,
  },

  summary: {
    color: "#C5C8D4",
    fontSize: 16,
    lineHeight: 24,
  },

  fade: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
  },

  readWrapper: {
    marginTop: 18,
  },

  readLink: {
    color: "#FFD54F",
    fontSize: 14,
    fontWeight: "700",
  },
});