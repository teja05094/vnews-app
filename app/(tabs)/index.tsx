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

import CategoryTabs from "../../src/components/CategoryTabs";
import NewsCard from "../../src/components/NewsCard";

/******** API ********/

const API = "https://vnews-backend.onrender.com/news";

/******** SCREEN ********/

const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function HomeScreen() {

  const [category,setCategory] = useState("india");
  const [articles,setArticles] = useState([]);
  const [loading,setLoading] = useState(true);
  const [refreshing,setRefreshing] = useState(false);
  const [headerHeight,setHeaderHeight] = useState(0);

  const flatRef = useRef(null);

  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();

  const availableHeight =
    SCREEN_HEIGHT -
    headerHeight -
    tabBarHeight -
    insets.bottom;

  /******** FETCH ********/

  const fetchNews = async(cat)=>{

    try{

      console.log("Fetching:",cat);

      const res =
      await fetch(`${API}/${cat}`);

      const json =
      await res.json();

      console.log("DATA:",json.length);

      /** CRITICAL FIX **/

      if(Array.isArray(json)){

        setArticles(json);

      }else{

        setArticles([]);

      }

    }catch(e){

      console.log("ERROR:",e);

      setArticles([]);

    }

    setLoading(false);
    setRefreshing(false);

  };


  /******** REFRESH ********/

  const onRefresh =
  useCallback(()=>{

    setRefreshing(true);

    fetchNews(category);

  },[category]);


  /******** CATEGORY CHANGE ********/

  useEffect(()=>{

    setLoading(true);

    fetchNews(category);

    flatRef.current?.
    scrollToOffset({
      offset:0,
      animated:false
    });

  },[category]);


  /******** LOADING ********/

  if(loading){

    return(

      <SafeAreaView style={styles.loader}>

        <StatusBar barStyle="light-content"/>

        <ActivityIndicator
        size="large"
        color="#FFD54F"
        />

      </SafeAreaView>

    );

  }


  /******** UI ********/

  return(

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content"/>

      <View
      onLayout={(e)=>
      setHeaderHeight(
      e.nativeEvent.layout.height
      )}
      >

        <Text style={styles.logo}>
        VNews
        </Text>

        <CategoryTabs
        category={category}
        onChange={setCategory}
        />

      </View>


      <FlatList

      ref={flatRef}

      data={articles}

      keyExtractor={(item,index)=>
      index.toString()
      }

      pagingEnabled

      snapToInterval={availableHeight}

      decelerationRate="fast"

      showsVerticalScrollIndicator={false}

      refreshControl={

        <RefreshControl
        refreshing={refreshing}
        onRefresh={onRefresh}
        tintColor="#FFD54F"
        />

      }

      renderItem={({item})=>(

        <NewsCard
        article={item}
        height={availableHeight}
        />

      )}

      />

    </SafeAreaView>

  );

}


/******** STYLES ********/

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0B0F1A"
},

loader:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#0B0F1A"
},

logo:{
fontSize:32,
fontWeight:"900",
color:"#FFD54F",
marginHorizontal:20,
marginTop:16
}

});