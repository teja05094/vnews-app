import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";

const FALLBACK =
  "https://via.placeholder.com/800x500/111827/FFD54F?text=VNews";

export default function NewsCard({ article, premium, height }) {
  if (!article) return null;

  const {
    title,
    description,
    image,
    link,
    source,
    publishedAgo,
  } = article;

  return (
    <View style={[styles.container, { height }]}>

      <Image
        source={{ uri: image || FALLBACK }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>

        <Text style={styles.source}>
          {source} • {publishedAgo}
        </Text>

        <Text style={[styles.title, premium && styles.premiumTitle]}>
          {title}
        </Text>

        <Text style={styles.summary}>
          {description}
        </Text>

        {link && (
          <TouchableOpacity
            onPress={() => Linking.openURL(link)}
            activeOpacity={0.7}
          >
            <Text style={styles.readLink}>
              Continue reading →
            </Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 18,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#161B26",
  },
  image: {
    width: "100%",
    height: 220,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  source: {
    color: "#FFD54F",
    fontWeight: "600",
    fontSize: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 14,
    lineHeight: 30,
  },
  premiumTitle: {
    fontSize: 25,
    lineHeight: 34,
  },
  summary: {
    color: "#C5C8D4",
    marginTop: 18,
    fontSize: 17,
    lineHeight: 28,
  },
  readLink: {
    marginTop: 22,
    color: "#FFD54F",
    fontSize: 14,
    fontWeight: "600",
  },
});