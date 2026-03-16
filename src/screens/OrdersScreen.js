import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const BASE_URL = "https://restaurant-backend-buov.onrender.com";

export default function OrdersScreen() {

  const navigation = useNavigation();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOrders = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setOrders(data);

    } catch (error) {
      console.log("Orders fetch error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

 useEffect(() => {
  fetchOrders();

  const interval = setInterval(() => {
    fetchOrders();
  }, 10000); // refresh every 10 seconds

  return () => clearInterval(interval);
}, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const formatStatus = (status) => {
    if (status === "placed") return "🟡 Placed";
    if (status === "preparing") return "🟠 Preparing";
    if (status === "out_for_delivery") return "🔵 Out for Delivery";
    if (status === "delivered") return "🟢 Delivered";
    return status;
  };

  const getStatusStyle = (status) => {
    if (status === "placed") return styles.placed;
    if (status === "preparing") return styles.preparing;
    if (status === "out_for_delivery") return styles.out;
    if (status === "delivered") return styles.delivered;
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("OrderDetails", { order: item })
      }
    >
      <View style={styles.card}>

        <Text style={styles.orderId}>
          Order #{item._id.slice(-6)}
        </Text>

        {item.items.map((i, index) => (
          <Text key={index}>
            {i.menuItem?.name} x{i.quantity}
          </Text>
        ))}

        <Text style={styles.total}>
          Total: ₹{item.totalAmount}
        </Text>

        <View style={[styles.statusBadge, getStatusStyle(item.orderStatus)]}>
          <Text style={styles.statusText}>
            {formatStatus(item.orderStatus)}
          </Text>
        </View>

        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>

      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item._id}
      renderItem={renderOrder}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
      ListEmptyComponent={
        <View style={styles.center}>
          <Text>No orders yet</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({

  card:{
    backgroundColor:"#fff",
    padding:16,
    marginBottom:12,
    borderRadius:12,
    elevation:3
  },

  orderId:{
    fontWeight:"bold",
    fontSize:16,
    marginBottom:6
  },

  total:{
    marginTop:5,
    fontWeight:"600"
  },

  statusBadge:{
    paddingHorizontal:12,
    paddingVertical:5,
    borderRadius:20,
    alignSelf:"flex-start",
    marginTop:6
  },

  statusText:{
    color:"#fff",
    fontWeight:"bold"
  },

  placed:{
    backgroundColor:"#f1c40f"
  },

  preparing:{
    backgroundColor:"#e67e22"
  },

  out:{
    backgroundColor:"#3498db"
  },

  delivered:{
    backgroundColor:"#2ecc71"
  },

  date:{
    marginTop:4,
    color:"gray"
  },

  center:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  }

});
