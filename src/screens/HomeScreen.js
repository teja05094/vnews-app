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

const API = "https://vnews-backend.onrender.com/news"

const { height: SCREEN_HEIGHT } = Dimensions.get("window")

export default function HomeScreen(){

const insets = useSafeAreaInsets()

const [category,setCategory] = useState("india")
const [articles,setArticles] = useState([])
const [loading,setLoading] = useState(true)
const [refreshing,setRefreshing] = useState(false)
const [headerHeight,setHeaderHeight] = useState(0)

const flatRef = useRef(null)
const currentIndex = useRef(0)
const fetching = useRef(false)

const CARD_HEIGHT =
SCREEN_HEIGHT -
headerHeight -
insets.bottom


/* =========================
FETCH NEWS
========================= */

const fetchNews = async(cat,background=false)=>{

if(fetching.current) return
fetching.current = true

const controller = new AbortController()
let timeout

try{

if(!background){
console.log("Fetching:",cat)
}

timeout = setTimeout(()=>{
controller.abort()
},8000)

const res = await fetch(`${API}/${cat}`,{
signal:controller.signal
})

clearTimeout(timeout)

if(!res.ok){
throw new Error("API error")
}

const json = await res.json()

let list = []

if(json?.ok && Array.isArray(json.articles)){
list = json.articles
}
else if(Array.isArray(json)){
list = json
}

/* basic validation */

list = list.filter(a => a && a.title && a.url)

/* fallback */

if(list.length === 0 && json?.articles){
list = json.articles
}

/* normalize ids */

list = list.map((item,index)=>({
...item,
id: item.id || item.url || `news-${index}`
}))

/* build feed + ads */

const feed = []

list.forEach((item,index)=>{

feed.push(item)

if((index+1)%5===0){
feed.push({
id:`ad-${index}`,
type:"ad"
})
}

})

/* IMPORTANT
background refresh should NOT reset scroll
*/

if(background){

setArticles(prev => {

/* prevent unnecessary rerender */

if(JSON.stringify(prev.slice(0,10)) === JSON.stringify(feed.slice(0,10))){
return prev
}

return feed

})

}else{

setArticles(feed)

}

}catch(err){

if(err.name==="AbortError"){
console.log("Request timeout:",cat)
}else{
console.log("News fetch error:",err)
}

}finally{

clearTimeout(timeout)

setLoading(false)
setRefreshing(false)
fetching.current = false

}

}


/* =========================
CATEGORY CHANGE
========================= */

useEffect(()=>{

setArticles([])
setLoading(true)

flatRef.current?.scrollToOffset({
offset:0,
animated:false
})

fetchNews(category)

},[category])


/* =========================
AUTO REFRESH (3 MINUTES)
========================= */

useEffect(()=>{

const interval = setInterval(()=>{

console.log("Auto refresh:",category)

fetchNews(category,true)

},180000) // 3 minutes

return ()=> clearInterval(interval)

},[category])


/* =========================
PULL REFRESH
========================= */

const onRefresh = ()=>{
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

const renderItem = ({item})=>{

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

/* INSHORTS STYLE SWIPE */

pagingEnabled
snapToInterval={CARD_HEIGHT}
snapToAlignment="start"
decelerationRate={0.92}
disableIntervalMomentum

scrollEnabled={!loading}
scrollEventThrottle={16}

/* performance */

initialNumToRender={5}
windowSize={5}
maxToRenderPerBatch={5}
removeClippedSubviews

showsVerticalScrollIndicator={false}

/* swipe haptics */

onMomentumScrollEnd={(event)=>{

const offsetY =
event?.nativeEvent?.contentOffset?.y || 0

const index =
Math.round(offsetY / CARD_HEIGHT)

if(index !== currentIndex.current){

currentIndex.current = index

Haptics.impactAsync(
Haptics.ImpactFeedbackStyle.Light
)

}

}}

/* pull refresh */

refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={onRefresh}
tintColor="#FFD54F"
/>
}

/* flatlist stability */

getItemLayout={(data,index)=>({
length:CARD_HEIGHT,
offset:CARD_HEIGHT*index,
index
})}

overScrollMode="never"
bounces={false}
/>

</SafeAreaView>

)

}


/* =========================
STYLES
========================= */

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