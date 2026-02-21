import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AppHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VNews</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
    paddingVertical: 14,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#1f1f1f",
  },
  title: {
    color: "#FFD54F",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 1,
  },
});
