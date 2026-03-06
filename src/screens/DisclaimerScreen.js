import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function DisclaimerScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Disclaimer</Text>

      <Text style={styles.text}>
        VNews is a news aggregation application that collects headlines,
        summaries, and publicly available information from various trusted
        news publishers and RSS feeds across the internet.
      </Text>

      <Text style={styles.text}>
        All news articles, images, logos, trademarks, and other media belong
        to their respective publishers and copyright owners. VNews does not
        claim ownership of any third-party content displayed within the app.
      </Text>

      <Text style={styles.text}>
        News summaries shown in this application may be automatically generated
        using artificial intelligence to provide a quick overview of the story.
        Users are encouraged to read the full article from the original
        publisher for complete and accurate information.
      </Text>

      <Text style={styles.text}>
        Audio playback available in the app is generated using text-to-speech
        technology and is provided for accessibility and convenience purposes
        only.
      </Text>

      <Text style={styles.text}>
        VNews does not guarantee the accuracy, completeness, or reliability
        of aggregated news content. Responsibility for the original article
        content lies solely with the respective publishers.
      </Text>

      <Text style={styles.text}>
        If you are a publisher or copyright owner and believe your content has
        been used improperly, please contact us and we will promptly review
        and remove the content if necessary.
      </Text>

      <Text style={styles.footer}>
        © VNews. All rights reserved.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFD54F",
    marginBottom: 20
  },

  text: {
    fontSize: 14,
    lineHeight: 22,
    color: "#D0D0D0",
    marginBottom: 16
  },

  footer: {
    fontSize: 13,
    color: "#888",
    marginTop: 10
  }

});