import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  RefreshControl,
  Dimensions,
  SafeAreaView,
} from "react-native";

import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CategoryTabs from "../components/CategoryTabs";
import NewsCard from "../components/NewsCard";

const API = "https://vnews-backend.onrender.com/v1/news";
const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function HomeScreen() {
  const [category, setCategory] = useState("india");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  const flatRef = useRef(null);
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();

  const availableHeight =
    SCREEN_HEIGHT -
    headerHeight -
    tabBarHeight -
    insets.bottom;

  const fetchNews = async (cat) => {
    try {
      const res = await fetch(`${API}/${cat}`);
      const json = await res.json();
      setArticles(Array.isArray(json?.articles) ? json.articles : []);
    } catch (error) {
      console.log("NEWS FETCH ERROR:", error);
      setArticles([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews(category);
  }, [category]);

  useEffect(() => {
    setLoading(true);
    fetchNews(category);
    flatRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [category]);

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#FFD54F" />
      </SafeAreaView>
    );
  }

  if (availableHeight <= 0) {
    return null; // Prevent layout crash during first render
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View
        onLayout={(e) =>
          setHeaderHeight(e.nativeEvent.layout.height)
        }
      >
        <Text style={styles.logo}>VNews</Text>
        <CategoryTabs
          category={category}
          onChange={setCategory}
        />
      </View>

      <FlatList
        ref={flatRef}
        data={articles}
        extraData={category}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        pagingEnabled
        snapToInterval={availableHeight}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: availableHeight,
          offset: availableHeight * index,
          index,
        })}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FFD54F"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No news available.
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <NewsCard
            article={item}
            premium={index === 0}
            height={availableHeight}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F1A",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B0F1A",
  },
  logo: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFD54F",
    marginHorizontal: 20,
    marginTop: 16,
  },
  emptyContainer: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#777",
    fontSize: 16,
  },
});