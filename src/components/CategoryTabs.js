import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const CATEGORIES = [
  { key: "india", label: "India" },

  { key: "inspire-india", label: "Inspire India" },

  { key: "business", label: "Business" },

  { key: "technology", label: "Technology" },

  { key: "world", label: "World" },

  { key: "sports", label: "Sports" },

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
              onPress={() => onChange(item.key)}
              style={styles.tab}
            >
              <Text
                style={[
                  styles.text,
                  active && styles.activeText,
                ]}
              >
                {item.label}
              </Text>

              {active && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingBottom: 12,
  },

  scroll: {
    paddingHorizontal: 20,
  },

  tab: {
    marginRight: 24,
  },

  text: {
    fontSize: 14.5,
    fontWeight: "500",
    color: "#8E99B5",
  },

  activeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  underline: {
    marginTop: 4,
    height: 2,
    backgroundColor: "#FFD54F",
    borderRadius: 1,
  },
});