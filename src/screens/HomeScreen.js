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

import { SafeAreaView } from "react-native-safe-area-context"
import * as Haptics from "expo-haptics"

import CategoryTabs from "../components/CategoryTabs"
import NewsCard from "../components/NewsCard"
import AdBanner from "../components/AdBanner"

const API = "https://vnews-backend.onrender.com/news"

const SCREEN_HEIGHT = Dimensions.get("window").height

export default function HomeScreen(){

const [category,setCategory] = useState("india")
const [articles,setArticles] = useState([])
const [loading,setLoading] = useState(true)
const [refreshing,setRefreshing] = useState(false)
const [headerHeight,setHeaderHeight] = useState(0)

const flatRef = useRef(null)
const currentIndex = useRef(0)

const CARD_HEIGHT = SCREEN_HEIGHT - headerHeight - 80


/* FETCH NEWS */

const fetchNews = async (cat) => {

try{

console.log("Fetching:",cat)

const res = await fetch(`${API}/${cat}`)

if(!res.ok){
console.log("API ERROR:",res.status)
setArticles([])
return
}

const json = await res.json()

let list = []

if(json?.articles){

if(Array.isArray(json.articles)){
list = json.articles
}else{
list = Object.values(json.articles)
}

}

console.log("DATA:", list.length)

/* INSERT ADS */

const withAds = []

list.forEach((item,index)=>{

withAds.push(item)

if((index+1)%4===0){
withAds.push({
id:`ad-${index}`,
type:"ad"
})
}

})

setArticles(withAds)

}catch(e){

console.log("NEWS FETCH ERROR",e)
setArticles([])

}

setLoading(false)
setRefreshing(false)

}

/* CATEGORY CHANGE */

useEffect(()=>{

setLoading(true)
fetchNews(category)

},[category])


/* REFRESH */

const onRefresh = ()=>{
setRefreshing(true)
fetchNews(category)
}


/* LOADING */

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


/* RENDER ITEM */

const renderItem = ({item})=>{

if(item?.type==="ad"){
return <AdBanner/>
}

return(
<NewsCard article={item} height={CARD_HEIGHT}/>
)

}


/* UI */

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

keyExtractor={(item,index)=>
item?.id ? String(item.id) : String(index)
}

pagingEnabled
snapToInterval={CARD_HEIGHT}
snapToAlignment="start"
decelerationRate="fast"

/* HAPTIC FEEDBACK */

onMomentumScrollEnd={(event)=>{

const index = Math.round(
event.nativeEvent.contentOffset.y / CARD_HEIGHT
)

if(index!==currentIndex.current){

currentIndex.current=index

Haptics.impactAsync(
Haptics.ImpactFeedbackStyle.Light
)

}

}}

showsVerticalScrollIndicator={false}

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