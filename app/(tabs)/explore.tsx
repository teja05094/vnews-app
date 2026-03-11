import { View, Text, StyleSheet } from "react-native";

export default function ExploreScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Explore
      </Text>

      <Text style={styles.text}>
        Trending topics and news discovery features will appear here soon.
      </Text>

    </View>
  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#0B0F1A",
    padding:20
  },

  title:{
    fontSize:26,
    fontWeight:"700",
    color:"#FFD54F",
    marginBottom:10
  },

  text:{
    fontSize:16,
    color:"#CCCCCC",
    textAlign:"center"
  }

});