import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";

import { useAudio } from "../context/AudioContext";

const FALLBACK =
  "https://via.placeholder.com/800x500/111827/FFD54F?text=VNews";

export default function NewsCard({ article }) {
  const { playAudio } = useAudio();

  const {
    title,
    description,
    image,
    link,
    source,
    publishedAgo,
  } = article;

  const isBreaking = publishedAgo?.includes("minute");

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      style={styles.card}
      onPress={() => Linking.openURL(link)}
    >
      <Image
        source={{ uri: image || FALLBACK }}
        style={styles.image}
      />

      {isBreaking && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>BREAKING</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.source}>
          {source} • {publishedAgo}
        </Text>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.summary}>
          {description}
        </Text>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.listenBtn}
            onPress={() => playAudio(`${title}. ${description}`)}
          >
            <Text style={styles.listenText}>Listen</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.readBtn}
            onPress={() => Linking.openURL(link)}
          >
            <Text style={styles.readText}>Read Full</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 18,
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: "#161616",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 300,
  },
  badge: {
    position: "absolute",
    top: 16,
    left: 16,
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
  source: {
    color: "#FFD54F",
    fontWeight: "700",
    fontSize: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 6,
    lineHeight: 28,
  },
  summary: {
    color: "#C5C8D4",
    marginTop: 10,
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  listenBtn: {
    borderWidth: 1.5,
    borderColor: "#FFD54F",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 24,
  },
  listenText: {
    color: "#FFD54F",
    fontWeight: "700",
  },
  readBtn: {
    backgroundColor: "#FFD54F",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 24,
  },
  readText: {
    fontWeight: "800",
  },
});