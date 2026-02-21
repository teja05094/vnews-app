import Tts from "react-native-tts";

/* ---------- INIT ---------- */
Tts.setDefaultRate(0.5);
Tts.setDefaultPitch(1.0);

Tts.getInitStatus().then(() => {
  // Prefer Indian English
  Tts.setDefaultLanguage("en-IN");
}).catch(() => {
  // fallback
  Tts.setDefaultLanguage("en-US");
});

/* ---------- CONTROLS ---------- */
export const speakText = (text) => {
  Tts.stop();
  Tts.speak(text);
};

export const stopSpeech = () => {
  Tts.stop();
};
