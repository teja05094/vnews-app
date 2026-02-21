import { API_BASE_URL } from "../config/api";

export async function getAudioUrl(text) {
  if (!text) return null;

  const url =
    `${API_BASE_URL}/v1/audio?text=` +
    encodeURIComponent(text);

  return url;
}
