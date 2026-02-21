import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  StatusBar,
  RefreshControl,
} from "react-native";

import CategoryTabs from "../components/CategoryTabs";
import NewsCard from "../components/NewsCard";
import HeroCarousel from "../components/HeroCarousel";

const API = "https://vnews-backend.onrender.com/v1/news";

export default function HomeScreen() {
  const [category, setCategory] = useState("india");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  async function fetchNews(cat) {
    if (!articles.length) setLoading(true);

    try {
      const res = await fetch(`${API}/${cat}`);
      const json = await res.json();

      const unique = removeVisualDuplicates(json?.articles || []);
      setArticles(unique);
      setLastUpdated("Updated just now");
    } catch (e) {
      console.log("NEWS FETCH ERROR:", e);
      setArticles([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews(category);
  }, [category]);

  useEffect(() => {
    fetchNews(category);
  }, [category]);

  const breaking = articles.filter(a => a?.publishedAgo?.includes("minute"));
  const heroArticles = breaking.length
    ? breaking.slice(0, 3)
    : articles.slice(0, 3);

  const heroIds = new Set(heroArticles.map(a => a?.id));
  const feedArticles = articles.filter(a => !heroIds.has(a?.id));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.logo}>VNews</Text>

      {lastUpdated && (
        <Text style={styles.updated}>{lastUpdated}</Text>
      )}

      <CategoryTabs
        category={category}
        onChange={setCategory}
      />

      {loading && (
        <ActivityIndicator
          size="large"
          color="#FFD54F"
          style={{ marginTop: 20 }}
        />
      )}

      <FlatList
        data={feedArticles}
        keyExtractor={(item, index) =>
          item?.id?.toString() || index.toString()
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={7}
        removeClippedSubviews={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FFD54F"
          />
        }
        ListHeaderComponent={
          <HeroCarousel articles={heroArticles} />
        }
        ListFooterComponent={
          <View style={styles.footerBox}>
            <Text style={styles.disclaimer}>
              News content is sourced from third-party publishers.
              VNews provides summarized information for quick understanding
              and does not claim ownership of external articles.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <NewsCard article={item} />
        )}
      />
    </View>
  );
}

/**********************
 SMART FRONTEND DUPLICATE FILTER
**********************/
function removeVisualDuplicates(articles) {
  const seen = new Set();
  return articles.filter(article => {
    const title = article.title?.toLowerCase().slice(0, 60);
    if (seen.has(title)) return false;
    seen.add(title);
    return true;
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  logo: {
    color: "#FFD54F",
    fontSize: 32,
    fontWeight: "900",
    paddingTop: 24,
    paddingHorizontal: 20,
  },
  updated: {
    color: "#8A8A8A",
    fontSize: 12,
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  footerBox: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  disclaimer: {
    color: "#8A8A8A",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
});