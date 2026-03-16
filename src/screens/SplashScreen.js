import { useEffect } from "react";
import { View, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SplashScreen({ navigation }) {

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      navigation.replace("Main");
    } else {
      navigation.replace("Login");
    }
  };

  return (
    <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
      <Text>Loading...</Text>
    </View>
  );
}