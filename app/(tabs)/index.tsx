import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  RefreshControl,
  Dimensions
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CategoryTabs from "../../src/components/CategoryTabs";
import NewsCard from "../../src/components/NewsCard";

const API = "https://vnews-backend.onrender.com/news";
const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function HomeScreen(){

const [category,setCategory] = useState("india");
const [articles,setArticles] = useState([]);
const [loading,setLoading] = useState(true);
const [refreshing,setRefreshing] = useState(false);
const [headerHeight,setHeaderHeight] = useState(0);

const flatRef = useRef(null);

const tabBarHeight = useBottomTabBarHeight();
const insets = useSafeAreaInsets();

const availableHeight =
SCREEN_HEIGHT - headerHeight - tabBarHeight - insets.bottom;


/******** FETCH NEWS ********/

const fetchNews = async(cat)=>{

try{

console.log("Fetching:",cat);

const res = await fetch(`${API}/${cat}`);
const json = await res.json();

let list = [];

if(json?.ok && Array.isArray(json.articles)){
list = json.articles;
}

/* remove ads + empty items */

list = list.filter(a => a && a.type !== "ad");

/* sort newest first */

list.sort((a,b)=>
new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
);

/* keep max 20 */

list = list.slice(0,20);

setArticles(list);

}catch(e){

console.log("FETCH ERROR",e);
setArticles([]);

}

setLoading(false);
setRefreshing(false);

};


/******** REFRESH ********/

const onRefresh = useCallback(()=>{

setRefreshing(true);
fetchNews(category);

},[category]);


/******** CATEGORY CHANGE ********/

useEffect(()=>{

setLoading(true);
fetchNews(category);

flatRef.current?.scrollToOffset({
offset:0,
animated:false
});

},[category]);


/******** LOADING ********/

if(loading){

return(

<SafeAreaView style={styles.loader}>

<ActivityIndicator size="large" color="#FFD54F"/>
<StatusBar barStyle="light-content"/>

</SafeAreaView>

);

}


/******** RENDER ********/

const renderItem = ({item})=>{

if(!item) return null;

return(
<NewsCard
article={item}
height={availableHeight}
/>
);

};


return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content"/>

<View
onLayout={(e)=>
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
renderItem={renderItem}

keyExtractor={(item,index)=>
item?.id ? String(item.id) : String(index)
}

pagingEnabled
snapToInterval={availableHeight}
decelerationRate="fast"

initialNumToRender={5}
maxToRenderPerBatch={5}
windowSize={5}
removeClippedSubviews

showsVerticalScrollIndicator={false}

refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={onRefresh}
tintColor="#FFD54F"
/>
}
/>

</SafeAreaView>

);

}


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