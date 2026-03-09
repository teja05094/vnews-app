import React, { useState } from "react"
import {
View,
Text,
Image,
StyleSheet,
TouchableOpacity,
ActivityIndicator,
Linking
} from "react-native"

import { LinearGradient } from "expo-linear-gradient"
import * as Audio from "expo-av"

import getAudioUrl from "../services/audioApi"

function NewsCard({ article, height }){

if(!article) return null

const [loadingAudio,setLoadingAudio]=useState(false)

const image =
article?.image ||
"https://images.unsplash.com/photo-1504711434969-e33886168f5c"

const source =
typeof article?.source==="string"
?article.source
:article?.source?.name||"News"


const playAudio = async()=>{

try{

setLoadingAudio(true)

const url = await getAudioUrl(
article.audioText||article.summary
)

if(!url){
setLoadingAudio(false)
return
}

const { sound } = await Audio.Audio.Sound.createAsync({
uri:url
})

await sound.playAsync()

setLoadingAudio(false)

}catch(e){

console.log("AUDIO ERROR",e)
setLoadingAudio(false)

}

}


const openArticle = ()=>{
if(article?.url){
Linking.openURL(article.url)
}
}


return(

<View style={[styles.card,{height}]}>

<View style={styles.imageWrapper}>

<Image
source={{uri:image}}
style={styles.image}
/>

<LinearGradient
colors={["transparent","rgba(0,0,0,0.9)"]}
style={styles.gradient}
>

<Text style={styles.title}>
{article?.title}
</Text>

</LinearGradient>

</View>

<View style={styles.content}>

<Text style={styles.meta}>
{source} • {article?.time}
</Text>

<Text numberOfLines={4} style={styles.summary}>
{article?.summary}
</Text>

<View style={styles.actions}>

<TouchableOpacity
style={styles.listenBtn}
onPress={playAudio}
>

{loadingAudio
? <ActivityIndicator color="#000"/>
: <Text style={styles.listenText}>▶ Listen</Text>
}

</TouchableOpacity>

<TouchableOpacity onPress={openArticle}>
<Text style={styles.moreText}>
Tap to know more
</Text>
</TouchableOpacity>

</View>

</View>

</View>

)

}

export default NewsCard

const styles = StyleSheet.create({

card:{
backgroundColor:"#111827",
borderRadius:18,
margin:14,
overflow:"hidden"
},

imageWrapper:{
position:"relative"
},

image:{
width:"100%",
height:240
},

gradient:{
position:"absolute",
bottom:0,
left:0,
right:0,
padding:16
},

title:{
color:"#fff",
fontSize:18,
fontWeight:"700"
},

content:{
padding:16
},

meta:{
fontSize:12,
color:"#9CA3AF",
marginBottom:8
},

summary:{
fontSize:14,
color:"#E5E7EB",
lineHeight:20
},

actions:{
marginTop:14
},

listenBtn:{
backgroundColor:"#FFD54F",
paddingVertical:10,
paddingHorizontal:18,
borderRadius:22,
alignSelf:"flex-start"
},

listenText:{
color:"#000",
fontWeight:"700"
},

moreText:{
marginTop:10,
color:"#FFD54F",
fontWeight:"600"
}

})