import { API_BASE_URL } from "../config/api";

export async function fetchNews(category) {

  const url = `${API_BASE_URL}/news/${category}`;

  console.log("FETCHING URL:", url);

  const res = await fetch(url);

  console.log("STATUS:", res.status);

  const text = await res.text();

  console.log("RAW RESPONSE:", text.substring(0,200));

  const json = JSON.parse(text);

  console.log("PARSED:", json.length);

  return json;
}