import React, { createContext, useContext, useState, useRef } from "react";
import { Audio } from "expo-audio";

const AudioContext = createContext();

export const useAudio = () => useContext(AudioContext);

export function AudioProvider({ children }) {
  const soundRef = useRef(null);

  const [title, setTitle] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /* PLAY */
  const playAudio = async (text) => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      const url =
        "https://vnews-backend.onrender.com/v1/audio?text=" +
        encodeURIComponent(text);

      const { sound } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );

      soundRef.current = sound;

      setTitle(text.slice(0, 60));
      setIsPlaying(true);

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
          setTitle(null);
        }
      });
    } catch (err) {
      console.log("Audio Error:", err);
    }
  };

  /* STOP */
  const stopAudio = async () => {
    if (!soundRef.current) return;

    await soundRef.current.stopAsync();
    await soundRef.current.unloadAsync();

    soundRef.current = null;
    setIsPlaying(false);
    setTitle(null);
  };

  return (
    <AudioContext.Provider
      value={{
        playAudio,
        stopAudio,
        isPlaying,
        title,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}
