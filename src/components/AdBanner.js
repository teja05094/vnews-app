import React from "react"
import { View, StyleSheet } from "react-native"
import {
BannerAd,
BannerAdSize,
TestIds
} from "react-native-google-mobile-ads"

export default function AdBanner(){

return(

<View style={styles.adContainer}>

<BannerAd
unitId={TestIds.BANNER}
size={BannerAdSize.ADAPTIVE_BANNER}
/>

</View>

)

}

const styles = StyleSheet.create({

adContainer:{
alignItems:"center",
justifyContent:"center",
marginVertical:10
}

})