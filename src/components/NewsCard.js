import React,{useState,useRef,useEffect} from "react"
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
import { Audio } from "expo-av"

import getAudioUrl from "../services/audioApi"

export default function NewsCard({article,height}){

const [loadingAudio,setLoadingAudio]=useState(false)

const soundRef = useRef(null)

if(!article) return null

/* =========================
SAFE DATA EXTRACTION
========================= */

const image =
article?.image ||
"https://images.unsplash.com/photo-1504711434969-e33886168f5c"

const title =
article?.title || "News update"

const summary =
article?.summary ||
article?.description ||
"Details unavailable."

/* handle source safely */

let sourceName = "News"

if(typeof article?.source === "string"){
sourceName = article.source
}

else if(typeof article?.source === "object"){
sourceName = article?.source?.name || "News"
}

const time =
article?.time ||
""

/* =========================
CONFIGURE AUDIO
========================= */

useEffect(()=>{

Audio.setAudioModeAsync({
playsInSilentModeIOS:true,
staysActiveInBackground:false,
shouldDuckAndroid:true
})

return ()=>{

if(soundRef.current){
soundRef.current.unloadAsync()
soundRef.current=null
}

}

},[])


/* =========================
PLAY AUDIO
========================= */

const playAudio = async()=>{

try{

if(loadingAudio) return

setLoadingAudio(true)

/* stop previous */

if(soundRef.current){

await soundRef.current.stopAsync()
await soundRef.current.unloadAsync()
soundRef.current=null

}

/* fetch audio url */

const url =
await getAudioUrl(
article?.audioText || summary
)

if(!url){

setLoadingAudio(false)
return

}

/* create sound */

const { sound } =
await Audio.Sound.createAsync(
{ uri:url },
{ shouldPlay:true }
)

soundRef.current = sound

/* auto cleanup */

sound.setOnPlaybackStatusUpdate(status=>{

if(status.didJustFinish){

sound.unloadAsync()
soundRef.current=null

}

})

}catch(e){

console.log("Audio error:",e)

}

setLoadingAudio(false)

}


/* =========================
OPEN ARTICLE
========================= */

const openArticle = ()=>{

if(article?.url){

Linking.openURL(article.url)

}

}


/* =========================
UI
========================= */

return(

<View style={[styles.card,{height}]}>

<View style={styles.imageWrapper}>

<Image
source={{uri:image}}
style={styles.image}
resizeMode="cover"
/>

<LinearGradient
colors={[
"rgba(0,0,0,0)",
"rgba(0,0,0,0.55)",
"rgba(0,0,0,0.95)"
]}
style={styles.gradient}
>

<Text style={styles.title}>
{title}
</Text>

</LinearGradient>

</View>


<View style={styles.content}>

<Text style={styles.meta}>
{sourceName} • {time}
</Text>

<Text numberOfLines={6} style={styles.summary}>
{summary}
</Text>


<View style={styles.actions}>

{/* PLAY BUTTON */}

<TouchableOpacity
style={styles.playButton}
onPress={playAudio}
activeOpacity={0.7}
>

{loadingAudio
? <ActivityIndicator color="#FFD54F"/>
: <Text style={styles.playIcon}>▶</Text>
}

</TouchableOpacity>


<TouchableOpacity
onPress={openArticle}
activeOpacity={0.7}
>

<Text style={styles.moreText}>
Tap to know more
</Text>

</TouchableOpacity>


</View>

</View>

</View>

)

}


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
height:260
},

gradient:{
position:"absolute",
bottom:0,
left:0,
right:0,
padding:16
},

title:{
color:"#FFFFFF",
fontSize:18,
fontWeight:"700",
lineHeight:22
},

content:{
padding:14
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
marginTop:12
},

playButton:{
width:42,
height:42,
borderRadius:21,
backgroundColor:"#FFD54F",
alignItems:"center",
justifyContent:"center",
marginBottom:12
},

playIcon:{
fontSize:18,
color:"#000",
fontWeight:"bold"
},

moreText:{
color:"#FFD54F",
fontWeight:"600"
}

})