import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from "react-native";

export default function SettingsScreen({ navigation }) {
  const [darkMode, setDarkMode] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [fontSize, setFontSize] = useState("medium");

  return (
    <View style={styles.container}>
      {/* TITLE */}
      <Text style={styles.header}>Settings</Text>

      {/* DARK MODE */}
      <View style={styles.row}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ true: "#FFD54F", false: "#555" }}
          thumbColor="#121212"
        />
      </View>

      {/* AUDIO */}
      <View style={styles.row}>
        <Text style={styles.label}>Audio News</Text>
        <Switch
          value={audioEnabled}
          onValueChange={setAudioEnabled}
          trackColor={{ true: "#FFD54F", false: "#555" }}
          thumbColor="#121212"
        />
      </View>

      {/* FONT SIZE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Font Size</Text>

        <View style={styles.fontRow}>
          {["small", "medium", "large"].map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.fontBtn,
                fontSize === size && styles.activeFontBtn,
              ]}
              onPress={() => setFontSize(size)}
            >
              <Text
                style={[
                  styles.fontText,
                  fontSize === size && styles.activeFontText,
                ]}
              >
                {size.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* DISCLAIMER */}
      <TouchableOpacity
        style={styles.linkBtn}
        onPress={() => navigation.navigate("Disclaimer")}
      >
        <Text style={styles.linkText}>Disclaimer</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ===============================
   STYLES
================================ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFD54F",
    marginBottom: 30,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#1F1F1F",
  },

  label: {
    fontSize: 16,
    color: "#E0E0E0",
  },

  section: {
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFD54F",
    marginBottom: 12,
  },

  fontRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  fontBtn: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#1F1F1F",
    alignItems: "center",
  },

  activeFontBtn: {
    backgroundColor: "#FFD54F",
  },

  fontText: {
    fontSize: 13,
    color: "#CCCCCC",
    fontWeight: "600",
  },

  activeFontText: {
    color: "#121212",
  },

  linkBtn: {
    marginTop: 40,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#1F1F1F",
    alignItems: "center",
  },

  linkText: {
    fontSize: 14,
    color: "#FFD54F",
    fontWeight: "600",
  },
});
