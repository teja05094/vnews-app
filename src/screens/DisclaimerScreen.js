import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function DisclaimerScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Disclaimer</Text>

      <Text style={styles.text}>
        This app aggregates news from publicly available sources.
        We do not claim ownership of any content.
      </Text>

      <Text style={styles.text}>
        All trademarks, logos, and news articles belong to their
        respective publishers.
      </Text>

      <Text style={styles.text}>
        Audio playback is generated for accessibility and convenience
        only.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFD54F",
    marginBottom: 20,
  },

  text: {
    fontSize: 14,
    lineHeight: 22,
    color: "#D0D0D0",
    marginBottom: 14,
  },
});
