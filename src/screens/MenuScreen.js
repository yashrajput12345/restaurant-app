import { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image
} from "react-native";
import API from "../api/api";
import { CartContext } from "../context/CartContext";

export default function MenuScreen({ route, navigation }) {

  const { categoryId, categoryName, search } = route.params || {};

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const [items, setItems] = useState([]);

  useEffect(() => {
    loadMenu();
  }, [categoryId, search]);

  const loadMenu = async () => {
    try {

      let url = "/api/menu";

      if (categoryId) {
        url = `/api/menu?category=${categoryId}`;
      }

      if (search) {
        url = `/api/menu?search=${search}`;
      }

      const res = await API.get(url);

      setItems(res.data);

    } catch (error) {
      console.log("Menu error", error);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderItem = ({ item }) => {

    const cartItem = cart.find(i => i._id === item._id);

    return (

      <View style={styles.card}>

        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />

        <View style={styles.info}>

          <Text style={styles.name}>
            {item.name}
          </Text>

          {item.description ? (
            <Text style={styles.description}>
              {item.description}
            </Text>
          ) : null}

          <View style={styles.bottomRow}>

            <Text style={styles.price}>
              ₹{item.price}
            </Text>

            {/* OUT OF STOCK CHECK */}
            {!item.isAvailable ? (

              <View style={styles.outOfStock}>
                <Text style={styles.outText}>
                  OUT OF STOCK
                </Text>
              </View>

            ) : cartItem ? (

              <View style={styles.qtyBox}>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => decreaseQty(item._id)}
                >
                  <Text style={styles.qtyText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>
                  {cartItem.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => increaseQty(item._id)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>

              </View>

            ) : (

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.addText}>
                  ADD
                </Text>
              </TouchableOpacity>

            )}

          </View>

        </View>

      </View>

    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {categoryName || "Menu"}
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      {cartCount > 0 && (
        <TouchableOpacity
          style={styles.floatingCart}
          onPress={() => navigation.navigate("Main", { screen: "Cart" })}
        >
          <Text style={styles.cartIcon}>🛒</Text>

          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>
              {cartCount}
            </Text>
          </View>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:15,
    backgroundColor:"#f6f6f6"
  },

  title:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:15
  },

  card:{
    backgroundColor:"#fff",
    borderRadius:15,
    marginBottom:18,
    overflow:"hidden",

    shadowColor:"#000",
    shadowOpacity:0.08,
    shadowRadius:6,
    shadowOffset:{width:0,height:3},

    elevation:4
  },

  image:{
    width:"100%",
    height:170
  },

  info:{
    padding:14
  },

  name:{
    fontSize:18,
    fontWeight:"bold"
  },

  description:{
    marginTop:4,
    color:"gray"
  },

  bottomRow:{
    marginTop:10,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
  },

  price:{
    fontSize:17,
    fontWeight:"bold",
    color:"#27ae60"
  },

  addButton:{
    backgroundColor:"#ff6b00",
    paddingHorizontal:18,
    paddingVertical:8,
    borderRadius:8
  },

  addText:{
    color:"#fff",
    fontWeight:"bold"
  },

  qtyBox:{
    flexDirection:"row",
    alignItems:"center"
  },

  qtyBtn:{
    backgroundColor:"#ff6b00",
    paddingHorizontal:12,
    paddingVertical:5,
    borderRadius:6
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

  outOfStock:{
    backgroundColor:"#ccc",
    paddingHorizontal:16,
    paddingVertical:8,
    borderRadius:8
  },

  outText:{
    fontWeight:"bold",
    color:"#444"
  },

  floatingCart:{
    position:"absolute",
    bottom:25,
    right:20,
    backgroundColor:"#ff6b00",
    width:60,
    height:60,
    borderRadius:30,
    justifyContent:"center",
    alignItems:"center",
    elevation:6
  },

  cartIcon:{
    fontSize:24,
    color:"#fff"
  },

  cartBadge:{
    position:"absolute",
    top:-5,
    right:-5,
    backgroundColor:"red",
    borderRadius:10,
    paddingHorizontal:6,
    paddingVertical:2
  },

  cartBadgeText:{
    color:"#fff",
    fontSize:12,
    fontWeight:"bold"
  }

});