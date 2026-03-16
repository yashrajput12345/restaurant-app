import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import MenuScreen from "../screens/MenuScreen";
import OrderDetailsScreen from "../screens/OrderDetailsScreen";   // ⭐ added
import BottomTabs from "./BottomTabs";
import OrderSuccessScreen from "../screens/OrderSuccessScreen";
import SelectAddressScreen from "../screens/SelectAddressScreen";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">

        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: "Create Account" }}
        />

        {/* Bottom Tabs */}
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />

        {/* Menu Screen */}
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
        />

        {/* ⭐ Order Details Screen */}
        <Stack.Screen
          name="OrderDetails"
          component={OrderDetailsScreen}
          options={{ title: "Order Details" }}
        />

        <Stack.Screen
  name="OrderSuccess"
  component={OrderSuccessScreen}
  options={{ headerShown:false }}
/>
    

          <Stack.Screen
  name="SelectAddress"
  component={SelectAddressScreen}
  options={{ title: "Select Address" }}
/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
