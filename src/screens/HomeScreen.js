import React, { useEffect, useState, useRef } from "react";

import {
View,
Text,
FlatList,
StyleSheet,
ActivityIndicator,
Dimensions,
StatusBar,
RefreshControl
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import CategoryTabs from "../components/CategoryTabs";
import NewsCard from "../components/NewsCard";

/******** API ********/

const API = "https://vnews-backend.onrender.com/news";

/******** SCREEN ********/

const SCREEN_HEIGHT = Dimensions.get("window").height;

/******** COMPONENT ********/

export default function HomeScreen(){

const [category,setCategory] = useState("india");
const [articles,setArticles] = useState([]);
const [loading,setLoading] = useState(true);
const [refreshing,setRefreshing] = useState(false);
const [headerHeight,setHeaderHeight] = useState(0);

const flatRef = useRef(null);
const requestRef = useRef(0);

/******** CARD HEIGHT ********/

const CARD_HEIGHT = SCREEN_HEIGHT - headerHeight - 70;

/******** FETCH NEWS ********/

const fetchNews = async(cat)=>{

const requestId = ++requestRef.current;

try{

console.log("Fetching:",cat);

const res = await fetch(`${API}/${cat}`);

const data = await res.json();

if(requestId !== requestRef.current) return;

let list = [];

if(Array.isArray(data)){
list = data;
}
else if(data?.articles){
list = data.articles;
}

/******** SANITIZE ********/

list = list.map(a=>({

id: a?.id || a?.url || Math.random().toString(),

title: a?.title || "Latest News",

summary:
a?.summary ||
a?.description ||
"Latest developments are expected as authorities continue monitoring the situation and more updates may emerge soon.",

image:
a?.image ||
"https://source.unsplash.com/800x600/?news",

url: a?.url || "",

source:
typeof a?.source === "string"
? a.source
: a?.source?.name || "News",

time: a?.time || "now"

}));

console.log("DATA:",list.length);

setArticles(list);

setTimeout(()=>{
flatRef.current?.scrollToOffset({
offset:0,
animated:false
});
},50);

}catch(e){

console.log("NEWS FETCH ERROR:",e);

setArticles([]);

}

setLoading(false);
setRefreshing(false);

};

/******** CATEGORY CHANGE ********/

useEffect(()=>{

setLoading(true);

fetchNews(category);

},[category]);

/******** REFRESH ********/

const onRefresh = ()=>{

setRefreshing(true);

fetchNews(category);

};

/******** LOADING ********/

if(loading){

return(

<SafeAreaView style={styles.center}>

<ActivityIndicator
size="large"
color="#FFD54F"
/>

<Text style={{color:"white",marginTop:10}}>
Loading news...
</Text>

</SafeAreaView>

);

}

/******** EMPTY STATE ********/

if(!articles.length){

return(

<SafeAreaView style={styles.center}>

<Text style={{color:"#FFD54F",fontSize:18}}>
No news available
</Text>

<Text style={{color:"#888",marginTop:8}}>
Pull to refresh
</Text>

</SafeAreaView>

);

}

/******** RENDER ITEM ********/

const renderItem = ({item}) => (

<NewsCard
article={item}
height={CARD_HEIGHT}
/>

);

/******** UI ********/

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content"/>

<View
onLayout={(e)=>setHeaderHeight(e.nativeEvent.layout.height)}
style={styles.header}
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

renderItem={renderItem}

pagingEnabled

showsVerticalScrollIndicator={false}

keyExtractor={(item,index)=>
item?.id ? String(item.id) : String(index)
}

refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={onRefresh}
tintColor="#FFD54F"
/>
}

removeClippedSubviews
windowSize={5}
initialNumToRender={5}
maxToRenderPerBatch={5}
updateCellsBatchingPeriod={50}

getItemLayout={(data,index)=>({
length:CARD_HEIGHT,
offset:CARD_HEIGHT*index,
index
})}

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

center:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#0B0F1A"
},

header:{
paddingTop:12,
paddingBottom:6
},

logo:{
fontSize:32,
fontWeight:"900",
color:"#FFD54F",
marginHorizontal:20,
marginBottom:8
}

});