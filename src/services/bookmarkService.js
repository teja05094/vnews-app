import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "BOOKMARKS";

export async function getBookmarks() {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export async function toggleBookmark(article) {
  const bookmarks = await getBookmarks();
  const exists = bookmarks.find((b) => b.id === article.id);

  const updated = exists
    ? bookmarks.filter((b) => b.id !== article.id)
    : [...bookmarks, article];

  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}
