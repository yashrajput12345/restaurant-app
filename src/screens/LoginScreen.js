import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../api/api";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter email and password");
      return;
    }

    try {

      setLoading(true);

   const response = await API.post("/api/auth/login", {
  email,
  password
});

console.log("LOGIN RESPONSE:", response.data);

const { token, name, email: userEmail } = response.data;

await AsyncStorage.setItem("token", token);

await AsyncStorage.setItem(
  "user",
  JSON.stringify({
    name,
    email: userEmail
  })
);

navigation.replace("Main");


    } catch (error) {

      console.log("Login error:", error);

      Alert.alert(
        "Login Failed",
        error.response?.data?.message || "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Welcome Back</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
        disabled={loading}
      >

        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.loginText}>Login</Text>
        )}

      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.registerText}>Create Account</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:20,
    backgroundColor:"#f8f8f8"
  },

  title:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:30,
    textAlign:"center",
    color:"#333"
  },

  input:{
    borderWidth:1,
    borderColor:"#ddd",
    padding:12,
    marginBottom:15,
    borderRadius:8,
    backgroundColor:"#fff"
  },

  loginBtn:{
    backgroundColor:"#ff6b00",
    padding:15,
    borderRadius:8,
    alignItems:"center",
    marginBottom:15
  },

  loginText:{
    color:"#fff",
    fontSize:16,
    fontWeight:"bold"
  },

  registerText:{
    textAlign:"center",
    color:"#ff6b00",
    fontWeight:"600"
  }

});
