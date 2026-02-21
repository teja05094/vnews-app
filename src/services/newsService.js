import { API_BASE_URL } from "../config/api";

export async function fetchNews(category, limit = 20) {
  const res = await fetch(
    `${API_BASE_URL}/v1/news/${category}?limit=${limit}`
  );

  const json = await res.json();

  if (!json.ok) {
    throw new Error("API error");
  }

  return json.articles;
}
