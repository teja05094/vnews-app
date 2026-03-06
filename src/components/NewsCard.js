import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking, ActivityIndicator } from "react-native";
import { Audio } from "expo-av";
import getAudioUrl from "../services/audioApi";

export default function NewsCard({ article, height }) {

const [loadingAudio,setLoadingAudio] = useState(false);

const source =
typeof article?.source === "string"
? article.source
: article?.source?.name || "News";

const image =
article?.image ||
"https://source.unsplash.com/800x600/?news";

/******** PLAY AUDIO ********/

const playAudio = async ()=>{

try{

setLoadingAudio(true);

const text = `${article.title}. ${article.summary}`;

const url = await getAudioUrl(text);

if(!url){
setLoadingAudio(false);
return;
}

const { sound } = await Audio.Sound.createAsync(
{ uri:url }
);

await sound.playAsync();

setLoadingAudio(false);

}catch(e){

console.log("AUDIO ERROR",e);
setLoadingAudio(false);

}

};

/******** OPEN ARTICLE ********/

const openArticle = ()=>{

if(article?.url){
Linking.openURL(article.url);
}

};

return (

<View style={[styles.card,{height}]}>

<Image
source={{uri:image}}
style={styles.image}
/>

<View style={styles.content}>

<Text style={styles.title}>
{article?.title}
</Text>

<Text style={styles.meta}>
{source} • {article?.time}
</Text>

<Text style={styles.summary}>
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

<TouchableOpacity
style={styles.moreBtn}
onPress={openArticle}
>

<Text style={styles.moreText}>
Tap to know more
</Text>

</TouchableOpacity>

</View>

</View>

</View>

);

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#111827",
borderRadius:18,
margin:14,
overflow:"hidden"
},

image:{
width:"100%",
height:210
},

content:{
padding:16
},

title:{
fontSize:18,
fontWeight:"700",
color:"#fff",
marginBottom:6
},

meta:{
fontSize:12,
color:"#aaa",
marginBottom:10
},

summary:{
fontSize:14,
color:"#d1d5db",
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

moreBtn:{
marginTop:10
},

moreText:{
color:"#FFD54F",
fontWeight:"600"
}

});