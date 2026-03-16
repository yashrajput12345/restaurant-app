import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {

  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {

      const user = await AsyncStorage.getItem("user");

      if (user) {
        const parsed = JSON.parse(user);
        setName(parsed.name);
        setEmail(parsed.email);
      }

    } catch (error) {
      console.log("User load error", error);
    }
  };

  const logout = async () => {

    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");

    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }]
    });

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Profile
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{name}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{email}</Text>

      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#f6f6f6"
  },

  title:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:20
  },

  card:{
    backgroundColor:"#fff",
    padding:20,
    borderRadius:12,
    marginBottom:20
  },

  label:{
    fontWeight:"bold",
    marginTop:10
  },

  value:{
    color:"gray",
    marginTop:2
  },

  logoutBtn:{
    backgroundColor:"#ff6b00",
    padding:15,
    borderRadius:10,
    alignItems:"center"
  },

  logoutText:{
    color:"#fff",
    fontWeight:"bold",
    fontSize:16
  }

});
