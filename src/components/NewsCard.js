import React, { useRef } from "react";
import {
View,
Text,
Image,
StyleSheet,
TouchableOpacity,
Linking
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Audio } from "expo-av";

import getAudioUrl from "../services/audioApi";

export default function NewsCard({ article, height }) {

if (!article) return null;

/******** SAFE DATA ********/

const title = article?.title || "No Title";

const description =
article?.summary ||
article?.description ||
"Summary unavailable.";

const image =
article?.image ||
"https://picsum.photos/600/400";

const link = article?.url || "";

const source =
article?.source || "VNews";

const time =
article?.time || "now";

const imageHeight = height * 0.34;

/******** AUDIO PLAYER ********/

const soundRef = useRef(null);

const playAudio = async () => {

try{

const text = title + ". " + description;

const url = await getAudioUrl(text);

if(!url) return;

/* stop previous audio */

if(soundRef.current){
await soundRef.current.stopAsync();
await soundRef.current.unloadAsync();
}

/* load new audio */

const { sound } =
await Audio.Sound.createAsync(
{ uri:url },
{ shouldPlay:true }
);

soundRef.current = sound;

}catch(e){

console.log("Audio error:",e);

}

};

/******** UI ********/

return(

<View style={[styles.outer,{height}]}>

<View style={[
styles.card,
{height:height-24}
]}>

{/* IMAGE */}

<View style={{height:imageHeight}}>

<Image
source={{uri:image}}
style={styles.image}
resizeMode="cover"
/>

<LinearGradient
colors={[
"transparent",
"rgba(0,0,0,0.7)"
]}
style={styles.gradient}
/>

<Text
numberOfLines={3}
style={styles.title}
>

{title}

</Text>

</View>

{/* CONTENT */}

<View style={styles.content}>

<View>

<Text style={styles.source}>
{source} • {time}
</Text>

<Text
style={styles.summary}
numberOfLines={10}
>

{description}

</Text>

</View>

{/* AUDIO BUTTON */}

<TouchableOpacity
style={styles.audioBtn}
onPress={playAudio}
activeOpacity={0.8}
>

<View style={styles.circle}>
<Text style={styles.playIcon}>▶</Text>
</View>

<Text style={styles.listenText}>
Listen
</Text>

</TouchableOpacity>

{/* LINK */}

<TouchableOpacity
onPress={()=>link && Linking.openURL(link)}
activeOpacity={0.8}
>

<Text style={styles.cta}>
Tap to know more
</Text>

</TouchableOpacity>

</View>

</View>

</View>

);

}

/******** STYLES ********/

const styles=StyleSheet.create({

outer:{
paddingTop:6,
paddingBottom:6
},

card:{
backgroundColor:"#141B2D",
borderRadius:22,
overflow:"hidden",
marginHorizontal:18,
justifyContent:"space-between"
},

image:{
width:"100%",
height:"100%",
position:"absolute"
},

gradient:{
position:"absolute",
bottom:0,
height:"60%",
width:"100%"
},

title:{
position:"absolute",
bottom:18,
left:18,
right:18,
color:"#FFF",
fontSize:20,
fontWeight:"700",
lineHeight:26,
textShadowColor:"rgba(0,0,0,0.6)",
textShadowOffset:{width:0,height:1},
textShadowRadius:3
},

content:{
flex:1,
padding:20,
justifyContent:"space-between"
},

source:{
fontSize:12,
color:"#9AA6C0",
marginBottom:10
},

summary:{
fontSize:15.5,
color:"#D6DCE8",
lineHeight:24
},

audioBtn:{
flexDirection:"row",
alignItems:"center",
marginTop:14
},

circle:{
width:38,
height:38,
borderRadius:20,
backgroundColor:"#FFD54F",
justifyContent:"center",
alignItems:"center",
marginRight:10
},

playIcon:{
fontSize:14,
fontWeight:"bold"
},

listenText:{
color:"#FFD54F",
fontSize:15,
fontWeight:"600"
},

cta:{
color:"#FFD54F",
marginTop:14,
fontWeight:"600"
}

});