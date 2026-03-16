import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import API from "../api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function OrderDetailsScreen({ route }) {

  const { order: initialOrder } = route.params;
  const [order, setOrder] = useState(initialOrder);

  const steps = ["placed", "preparing", "out_for_delivery", "delivered"];
  const currentStep = steps.indexOf(order.orderStatus);

  const formatStep = (step) => {
    if (step === "placed") return "Placed";
    if (step === "preparing") return "Preparing";
    if (step === "out_for_delivery") return "Out for Delivery";
    if (step === "delivered") return "Delivered";
    return step;
  };

  // Fetch latest order status
const fetchOrder = async () => {

  try {

    const token = await AsyncStorage.getItem("token");

    const res = await API.get("/api/orders/my-orders", {
      headers:{
        Authorization:`Bearer ${token}`
      }
    });

    const updatedOrder = res.data.find(
      (o) => o._id === order._id
    );

    if(updatedOrder){
      setOrder(updatedOrder);
    }

  } catch(error){
    console.log("Order refresh error:", error.message);
  }

};

  // Auto refresh every 10 seconds
  useEffect(() => {

    const interval = setInterval(() => {
      fetchOrder();
    }, 10000);

    return () => clearInterval(interval);

  }, []);

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Order #{order._id.slice(-6)}
      </Text>

      {/* ORDER TRACKER */}
      <View style={styles.trackerContainer}>

        {steps.map((step, index) => {

          const active = index <= currentStep;

          return (

            <View key={index} style={styles.stepWrapper}>

              <View style={styles.stepBox}>

                <View
                  style={[
                    styles.circle,
                    active && styles.activeCircle
                  ]}
                >
                  {active && <Text style={styles.tick}>✓</Text>}
                </View>

                <Text
                  style={[
                    styles.stepText,
                    active && styles.activeText
                  ]}
                >
                  {formatStep(step)}
                </Text>

              </View>

              {index !== steps.length - 1 && (
                <View
                  style={[
                    styles.line,
                    index < currentStep && styles.activeLine
                  ]}
                />
              )}

            </View>

          );

        })}

      </View>


      {/* ITEMS */}
      <Text style={styles.section}>Items</Text>

      {order.items.map((item, index) => (

        <View key={index} style={styles.itemCard}>

          <Text style={styles.itemName}>
            {item.menuItem?.name}
          </Text>

          <Text style={styles.itemDetails}>
            Qty: {item.quantity}
          </Text>

          <Text style={styles.itemPrice}>
            ₹{item.price}
          </Text>

        </View>

      ))}


      {/* ORDER DETAILS */}
      <Text style={styles.section}>Total</Text>
      <Text style={styles.value}>₹{order.totalAmount}</Text>

      <Text style={styles.section}>Address</Text>
      <Text style={styles.value}>{order.address}</Text>

      <Text style={styles.section}>Payment Status</Text>
      <Text style={styles.value}>{order.paymentStatus}</Text>

      <Text style={styles.section}>Order Status</Text>
      <Text style={styles.value}>{formatStep(order.orderStatus)}</Text>

      <Text style={styles.section}>Date</Text>
      <Text style={styles.value}>
        {new Date(order.createdAt).toLocaleString()}
      </Text>

    </View>

  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#f6f7fb"
  },

  title:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:25
  },

  trackerContainer:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:30
  },

  stepWrapper:{
    flexDirection:"row",
    alignItems:"center",
    flex:1
  },

  stepBox:{
    alignItems:"center"
  },

  circle:{
    width:28,
    height:28,
    borderRadius:14,
    backgroundColor:"#ddd",
    justifyContent:"center",
    alignItems:"center"
  },

  activeCircle:{
    backgroundColor:"#ff6b00"
  },

  tick:{
    color:"#fff",
    fontWeight:"bold"
  },

  stepText:{
    fontSize:11,
    marginTop:6,
    textAlign:"center",
    color:"#777"
  },

  activeText:{
    color:"#000",
    fontWeight:"bold"
  },

  line:{
    height:2,
    flex:1,
    backgroundColor:"#ddd",
    marginHorizontal:5
  },

  activeLine:{
    backgroundColor:"#ff6b00"
  },

  section:{
    marginTop:18,
    fontWeight:"bold",
    fontSize:16
  },

  itemCard:{
    backgroundColor:"#fff",
    padding:12,
    borderRadius:10,
    marginTop:8,

    shadowColor:"#000",
    shadowOpacity:0.05,
    shadowRadius:4,
    shadowOffset:{width:0,height:2},

    elevation:2
  },

  itemName:{
    fontWeight:"bold"
  },

  itemDetails:{
    color:"#777",
    marginTop:2
  },

  itemPrice:{
    color:"#ff6b00",
    fontWeight:"bold",
    marginTop:4
  },

  value:{
    marginTop:5,
    color:"#444"
  }

});