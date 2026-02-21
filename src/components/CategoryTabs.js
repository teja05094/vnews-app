import React, { memo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const GOLD = "#FFD54F";
const DARK = "#1B1B1B";
const MUTED = "#9E9E9E";

const CATEGORIES = [
  { key: "india", label: "India" },
  { key: "inspire-india", label: "Inspire" },
  { key: "business", label: "Business" },
  { key: "technology", label: "Technology" },
  { key: "world", label: "World" },
  { key: "sports", label: "Sports" },
  { key: "entertainment", label: "Entertainment" },
];

function CategoryTabs({ category, onChange }) {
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
              activeOpacity={0.85}
              onPress={() => onChange(item.key)}
              style={[styles.tab, active && styles.activeTab]}
            >
              <Text
                style={[
                  styles.text,
                  active && styles.activeText,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default memo(CategoryTabs);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: DARK,
    paddingVertical: 12,
  },
  scroll: {
    paddingHorizontal: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 22,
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