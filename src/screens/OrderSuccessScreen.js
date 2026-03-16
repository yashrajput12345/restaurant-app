import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function OrderSuccessScreen() {

  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      <Text style={styles.icon}>✅</Text>

      <Text style={styles.title}>
        Order Placed Successfully!
      </Text>

      <Text style={styles.subtitle}>
        Your food is being prepared.
      </Text>

      <TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate("Main", { screen: "Orders" })}
>
  <Text style={styles.buttonText}>
    Track Order
  </Text>
</TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#fff",
    padding:20
  },

  icon:{
    fontSize:70,
    marginBottom:20
  },

  title:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:10
  },

  subtitle:{
    fontSize:16,
    color:"gray",
    marginBottom:30
  },

  button:{
    backgroundColor:"#ff6b00",
    paddingHorizontal:40,
    paddingVertical:14,
    borderRadius:10
  },

  buttonText:{
    color:"#fff",
    fontSize:16,
    fontWeight:"bold"
  }

});
