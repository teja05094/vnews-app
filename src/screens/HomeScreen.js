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

const API =
"https://vnews-backend.onrender.com/news";


/******** SCREEN ********/

const SCREEN_HEIGHT =
Dimensions.get("window").height;


/******** COMPONENT ********/

export default function HomeScreen(){

const [category,setCategory]=useState("india");

const [articles,setArticles]=useState([]);

const [loading,setLoading]=useState(true);

const [refreshing,setRefreshing]=useState(false);

const [headerHeight,setHeaderHeight]=useState(0);

const flatRef=useRef(null);


/******** PERFECT CARD HEIGHT ********/

const CARD_HEIGHT =
SCREEN_HEIGHT
-
headerHeight
-
70; // bottom tab safe


/******** FETCH NEWS ********/

const fetchNews = async(cat)=>{

try{

const res =
await fetch(`${API}/${cat}`);

const data =
await res.json();

if(Array.isArray(data)){

setArticles(data);

}else{

setArticles([]);

}

}catch(e){

console.log("API ERROR",e);

setArticles([]);

}

setLoading(false);

setRefreshing(false);

};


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


/******** REFRESH ********/

const onRefresh=()=>{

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


/******** UI ********/

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content"/>


{/* HEADER */}

<View
onLayout={(e)=>
setHeaderHeight(
e.nativeEvent.layout.height
)
}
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



{/* NEWS FEED */}
<FlatList

ref={flatRef}

data={articles}

pagingEnabled

showsVerticalScrollIndicator={false}

keyExtractor={(item,index)=>
item?.id ? item.id : index.toString()
}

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
height={CARD_HEIGHT}
/>

)}

/>


/******** PERFORMANCE ********/

removeClippedSubviews
windowSize={3}
initialNumToRender={3}
maxToRenderPerBatch={3}
updateCellsBatchingPeriod={50}

keyExtractor={(item, index) =>
  item?.id ? item.id : index.toString()
}

getItemLayout={(data,index)=>({

length:CARD_HEIGHT,

offset:CARD_HEIGHT*index,

index

})}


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

height={CARD_HEIGHT}

/>

)}

/>

</SafeAreaView>

);

}


/******** STYLES ********/

const styles=StyleSheet.create({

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