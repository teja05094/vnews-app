import React from "react"
import { View, Text, StyleSheet } from "react-native"

export default function AdBanner(){

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Sponsored</Text>
    </View>
  )

}

const styles = StyleSheet.create({

  container:{
    height:60,
    marginVertical:10,
    alignItems:"center",
    justifyContent:"center",
    backgroundColor:"#111827",
    borderRadius:10
  },

  text:{
    color:"#FFD54F",
    fontSize:14,
    fontWeight:"600"
  }

})