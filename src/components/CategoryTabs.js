import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

/* COLORS (LOCKED) */
const GOLD = "#FFD54F";
const DARK = "#1B1B1B";
const MUTED = "#9E9E9E";

/* MUST MATCH BACKEND */
const CATEGORIES = [
  { key: "inspire-india", label: "Inspire India" },
  { key: "india", label: "India" },
  { key: "world", label: "World" },
  { key: "sports", label: "Sports" },
  { key: "technology", label: "Technology" },
  { key: "entertainment", label: "Entertainment" },
];

export default function CategoryTabs({ category, onChange }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {CATEGORIES.map((item) => {
          const active = category === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.8}
              onPress={() => {
                console.log("TAB PRESSED:", item.key);
                onChange(item.key);
              }}
              style={[styles.tab, active && styles.activeTab]}
            >
              <Text style={[styles.text, active && styles.activeText]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: DARK,
    paddingVertical: 12,

    /* 🔥 TOUCH FIX */
    zIndex: 999,
    elevation: 10,
  },
  scroll: {
    paddingHorizontal: 12,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#2A2A2A",
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: GOLD,
  },
  text: {
    color: MUTED,
    fontSize: 14,
    fontWeight: "600",
  },
  activeText: {
    color: "#000",
    fontWeight: "700",
  },
});
