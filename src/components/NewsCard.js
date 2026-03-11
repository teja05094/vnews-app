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

const image =
article?.image ||
"https://images.unsplash.com/photo-1504711434969-e33886168f5c"


/* CONFIGURE AUDIO MODE */

useEffect(()=>{

Audio.setAudioModeAsync({
playsInSilentModeIOS:true,
shouldDuckAndroid:true
})

return ()=>{

if(soundRef.current){
soundRef.current.unloadAsync()
soundRef.current=null
}

}

},[])



/* PLAY AUDIO */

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

/* get audio url */

const url =
await getAudioUrl(
article.audioText || article.summary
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


/* stop when finished */

sound.setOnPlaybackStatusUpdate(status=>{

if(status.didJustFinish){

sound.unloadAsync()
soundRef.current=null

}

})


}catch(e){

console.log("AUDIO ERROR:",e)

}

setLoadingAudio(false)

}



/* OPEN ARTICLE */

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
colors={[
"rgba(0,0,0,0)",
"rgba(0,0,0,0.6)",
"rgba(0,0,0,0.95)"
]}
style={styles.gradient}
>

<Text style={styles.title}>
{article?.title}
</Text>

</LinearGradient>

</View>



<View style={styles.content}>

<Text style={styles.meta}>
{article?.source} • {article?.time}
</Text>

<Text numberOfLines={6} style={styles.summary}>
{article?.summary}
</Text>


<View style={styles.actions}>

{/* PLAY BUTTON */}

<TouchableOpacity
style={styles.playButton}
onPress={playAudio}
>

{loadingAudio
? <ActivityIndicator color="#FFD54F"/>
: <Text style={styles.playIcon}>▶</Text>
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
color:"#fff",
fontSize:18,
fontWeight:"700"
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