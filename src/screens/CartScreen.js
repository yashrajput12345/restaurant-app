import { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from "react-native";
import { CartContext } from "../context/CartContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../api/api";
import { useStripe } from "@stripe/stripe-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function CartScreen() {

  const { cart, increaseQty, decreaseQty, clearCart } = useContext(CartContext);
  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const navigation = useNavigation();
  const route = useRoute();

  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("online");

  useEffect(() => {
    if (route.params?.selectedAddress) {
      setAddress(route.params.selectedAddress);
    }
  }, [route.params?.selectedAddress]);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {

    if (cart.length === 0) {
      Alert.alert("Cart Empty", "Add items to cart first");
      return;
    }

    if (!address) {
      Alert.alert("Address Required", "Please select delivery address");
      return;
    }

    try {

      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const items = cart.map(item => ({
        menuItem: item._id,
        quantity: item.quantity,
        price: item.price
      }));

      const res = await API.post(
        "/api/orders",
        {
          items,
          totalAmount: totalPrice,
          address: address,
          paymentMethod: paymentMethod
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      // COD FLOW
      if(paymentMethod === "cod"){

        clearCart();
        navigation.navigate("OrderSuccess");
        return;

      }

      // ONLINE PAYMENT FLOW
      const clientSecret = res.data.clientSecret;

      const { error } = await initPaymentSheet({
        merchantDisplayName: "Restaurant App",
        paymentIntentClientSecret: clientSecret,
      });

      if (error) {
        Alert.alert("Payment Error", error.message);
        return;
      }

      const paymentResponse = await presentPaymentSheet();

      if (paymentResponse.error) {

        Alert.alert("Payment Failed", paymentResponse.error.message);

      } else {

        clearCart();
        navigation.navigate("OrderSuccess");

      }

    } catch (error) {

      console.log("Checkout error:", error);
      Alert.alert("Error", "Order creation failed");

    } finally {
      setLoading(false);
    }

  };

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹{item.price}</Text>
      </View>

      <View style={styles.qtyBox}>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => decreaseQty(item._id)}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>

        <Text style={styles.qtyNumber}>
          {item.quantity}
        </Text>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => increaseQty(item._id)}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>

      </View>

    </View>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Your Cart</Text>

      {/* Address Section */}

      <View style={styles.addressBox}>

        <View style={styles.addressRow}>

          <Text style={styles.addressLabel}>
            Deliver To
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("SelectAddress")}
          >
            <Text style={styles.changeBtn}>
              Change
            </Text>
          </TouchableOpacity>

        </View>

        {address ? (
          <Text style={styles.addressText}>📍 {address}</Text>
        ) : (
          <Text style={styles.addressPlaceholder}>
            No address selected
          </Text>
        )}

      </View>

      {/* Cart Items */}

      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Your cart is empty
            </Text>
          </View>
        }
      />

      {/* Payment Method */}

      {cart.length > 0 && (

        <View style={styles.paymentBox}>

          <Text style={styles.paymentTitle}>
            Payment Method
          </Text>

          <View style={styles.paymentRow}>

            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "online" && styles.paymentActive
              ]}
              onPress={() => setPaymentMethod("online")}
            >
              <Text style={styles.paymentText}>
                Online Payment
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "cod" && styles.paymentActive
              ]}
              onPress={() => setPaymentMethod("cod")}
            >
              <Text style={styles.paymentText}>
                Cash on Delivery
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      )}

      {/* Checkout Section */}

      {cart.length > 0 && (

        <View style={styles.totalBox}>

          <Text style={styles.totalText}>
            Total: ₹{totalPrice}
          </Text>

          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={handleCheckout}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#fff"/>
            ) : (
              <Text style={styles.checkoutText}>
                Place Order
              </Text>
            )}

          </TouchableOpacity>

        </View>

      )}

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
    fontSize:24,
    fontWeight:"bold",
    marginBottom:15
  },

  addressBox:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginBottom:15
  },

  addressRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginBottom:5
  },

  addressLabel:{
    fontWeight:"bold"
  },

  changeBtn:{
    color:"#ff6b00",
    fontWeight:"bold"
  },

  addressText:{
    color:"#333"
  },

  addressPlaceholder:{
    color:"gray"
  },

  card:{
    backgroundColor:"#fff",
    padding:18,
    borderRadius:15,
    marginBottom:15,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    elevation:4
  },

  name:{
    fontSize:18,
    fontWeight:"600"
  },

  price:{
    color:"#27ae60",
    marginTop:4
  },

  qtyBox:{
    flexDirection:"row",
    alignItems:"center"
  },

  qtyBtn:{
    backgroundColor:"#ff6b00",
    paddingHorizontal:12,
    paddingVertical:6,
    borderRadius:8
  },

  qtyText:{
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  },

  qtyNumber:{
    marginHorizontal:12,
    fontSize:16,
    fontWeight:"bold"
  },

  paymentBox:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginBottom:15
  },

  paymentTitle:{
    fontWeight:"bold",
    marginBottom:10
  },

  paymentRow:{
    flexDirection:"row",
    justifyContent:"space-between"
  },

  paymentBtn:{
    flex:1,
    padding:12,
    borderRadius:10,
    backgroundColor:"#f2f2f2",
    marginRight:10,
    alignItems:"center"
  },

  paymentActive:{
    backgroundColor:"#ffe5d0"
  },

  paymentText:{
    fontWeight:"600"
  },

  totalBox:{
    paddingTop:10,
    borderTopWidth:1,
    borderColor:"#eee"
  },

  totalText:{
    fontSize:18,
    fontWeight:"bold",
    marginBottom:10
  },

  checkoutBtn:{
    backgroundColor:"#ff6b00",
    padding:16,
    borderRadius:12,
    alignItems:"center"
  },

  checkoutText:{
    color:"#fff",
    fontSize:16,
    fontWeight:"bold"
  },

  emptyBox:{
    marginTop:60,
    alignItems:"center"
  },

  emptyText:{
    color:"#777",
    fontSize:16
  }

});