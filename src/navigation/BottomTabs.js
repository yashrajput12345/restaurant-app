import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import HomeScreen from "../screens/HomeScreen";
import CartScreen from "../screens/CartScreen";
import OrdersScreen from "../screens/OrdersScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {

  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown:false,

        tabBarIcon: ({ color, size }) => {

          let iconName;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Cart") iconName = "cart";
          else if (route.name === "Orders") iconName = "receipt";
          else if (route.name === "Profile") iconName = "person";

          return <Ionicons name={iconName} size={size} color={color} />;
        },

        tabBarActiveTintColor:"#ff6b00",
        tabBarInactiveTintColor:"gray",

        tabBarStyle:{
          height:65,
          paddingBottom:10,
          backgroundColor:"#fff",
          borderTopWidth:0,
          elevation:10
        }

      })}
    >

      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarBadge: cartCount > 0 ? cartCount : null
        }}
      />

      <Tab.Screen name="Orders" component={OrdersScreen} />

      <Tab.Screen name="Profile" component={ProfileScreen} />

    </Tab.Navigator>
  );
}
