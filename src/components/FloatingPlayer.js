import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { useAudio } from "../context/AudioContext";

export default function FloatingPlayer() {
  const { title, stopAudio, isPlaying } = useAudio();

  if (!title) return null;

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={80} tint="dark" style={styles.container}>
        
        <View style={styles.dot} />

        <Text numberOfLines={1} style={styles.title}>
          Listening...
        </Text>

        <TouchableOpacity onPress={stopAudio} style={styles.button}>
          <Text style={styles.buttonText}>
            {isPlaying ? "Stop" : "Close"}
          </Text>
        </TouchableOpacity>

      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 30,
    left: 16,
    right: 16,
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 28,
    overflow: "hidden",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFD54F",
    marginRight: 10,
  },

  title: {
    flex: 1,
    color: "white",
    fontWeight: "700",
  },

  button: {
    backgroundColor: "#FFD54F",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  buttonText: {
    fontWeight: "800",
    color: "#000",
  },
});
