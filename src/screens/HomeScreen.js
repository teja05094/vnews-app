import React, { useEffect, useState, useRef } from "react"
import {
View,
Text,
FlatList,
StyleSheet,
ActivityIndicator,
Dimensions,
StatusBar,
RefreshControl
} from "react-native"

import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context"
import * as Haptics from "expo-haptics"

import CategoryTabs from "../components/CategoryTabs"
import NewsCard from "../components/NewsCard"
import AdBanner from "../components/AdBanner"

const API="https://vnews-backend.onrender.com/news"

const { height:SCREEN_HEIGHT } = Dimensions.get("window")

export default function HomeScreen(){

const insets = useSafeAreaInsets()

const [category,setCategory]=useState("india")
const [articles,setArticles]=useState([])
const [loading,setLoading]=useState(true)
const [refreshing,setRefreshing]=useState(false)
const [headerHeight,setHeaderHeight]=useState(0)

const flatRef = useRef(null)
const currentIndex = useRef(0)

const CARD_HEIGHT =
SCREEN_HEIGHT -
headerHeight -
insets.bottom


/* =========================
FETCH NEWS
========================= */

const fetchNews = async(cat)=>{

try{

console.log("Fetching:",cat)

const res = await fetch(`${API}/${cat}`)
const json = await res.json()

let list=[]

if(json?.ok && Array.isArray(json.articles)){
list=json.articles
}

/* remove invalid news */

list=list.filter(a =>
a &&
a.title &&
a.summary &&
a.image &&
a.url
)

/* SORT BY FRESH TIME */

const parseTime = (time)=>{

if(!time) return 9999

if(time.includes("min")){
return parseInt(time)/60
}

if(time.includes("hour")){
return parseInt(time)
}

return 9999
}

list.sort((a,b)=> parseTime(a.time) - parseTime(b.time))

/* INSERT ADS */

const feed=[]

list.forEach((item,index)=>{

feed.push(item)

if((index+1)%5===0){

feed.push({
id:`ad-${index}`,
type:"ad"
})

}

})

setArticles(feed)

}catch(e){

console.log("NEWS ERROR",e)
setArticles([])

}

setLoading(false)
setRefreshing(false)

}


/* =========================
CATEGORY CHANGE
========================= */

useEffect(()=>{

setArticles([])      // clear previous news
setLoading(true)

flatRef.current?.scrollToOffset({
offset:0,
animated:false
})

fetchNews(category)

},[category])


/* =========================
PULL REFRESH
========================= */

const onRefresh=()=>{

setArticles([])
setRefreshing(true)

fetchNews(category)

}


/* =========================
LOADING SCREEN
========================= */

if(loading){

return(

<SafeAreaView style={styles.center}>

<ActivityIndicator size="large" color="#FFD54F"/>

<Text style={styles.loadingText}>
Loading news...
</Text>

</SafeAreaView>

)

}


/* =========================
RENDER ITEM
========================= */

const renderItem=({item})=>{

if(!item) return null

if(item.type==="ad"){
return <AdBanner/>
}

return(
<NewsCard
article={item}
height={CARD_HEIGHT}
/>
)

}


/* =========================
UI
========================= */

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content"/>

<View
onLayout={(e)=>setHeaderHeight(e.nativeEvent.layout.height)}
style={styles.header}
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
extraData={articles}

renderItem={renderItem}

keyExtractor={(item,index)=>
item?.id ? String(item.id) : String(index)
}

pagingEnabled
snapToInterval={CARD_HEIGHT}
snapToAlignment="start"
decelerationRate="fast"

showsVerticalScrollIndicator={false}

initialNumToRender={5}
windowSize={5}
maxToRenderPerBatch={5}
removeClippedSubviews

onMomentumScrollEnd={(event)=>{

const offsetY = event.nativeEvent.contentOffset.y
const index = Math.round(offsetY/CARD_HEIGHT)

if(index!==currentIndex.current){

currentIndex.current=index

Haptics.impactAsync(
Haptics.ImpactFeedbackStyle.Light
)

}

}}

refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={onRefresh}
tintColor="#FFD54F"
/>
}

getItemLayout={(data,index)=>({
length:CARD_HEIGHT,
offset:CARD_HEIGHT*index,
index
})}

/>

</SafeAreaView>

)

}


/* =========================
STYLES
========================= */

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

loadingText:{
color:"white",
marginTop:10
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

})