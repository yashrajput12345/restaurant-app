import { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { CartContext } from "../context/CartContext";
import API from "../api/api";

export default function HomeScreen({ navigation }) {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const [categories, setCategories] = useState([]);
  const [trending, setTrending] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCategories();
    loadTrending();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await API.get("/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadTrending = async () => {
    try {

      const res = await API.get("/api/menu/trending");

      setTrending(res.data);

    } catch (error) {

      console.log("Trending error", error);

    }
  };

  const handleSearch = () => {
    if (!search.trim()) return;

    navigation.navigate("Menu", {
      search: search
    });
  };

  const getCategoryImage = (name) => {

    const images = {
      Burger:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
      Pizza:"https://images.unsplash.com/photo-1601924582975-7e6b4c0b63c5?w=800",
      Drinks:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800",
      Dessert:"https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800"
    };

    return images[name] ||
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800";
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <LinearGradient
        colors={["#ff6b00", "#ff9f43"]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>
          Delicious Food 🍔
        </Text>

        <Text style={styles.headerSub}>
          Find your favorite meals
        </Text>

        <TextInput
          placeholder="Search food..."
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={handleSearch}
          style={styles.search}
        />
      </LinearGradient>


      {/* PROMO SLIDER */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.slider}
      >

        <Image
          source={{uri:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"}}
          style={styles.sliderImage}
        />

        <Image
          source={{uri:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=800"}}
          style={styles.sliderImage}
        />

        <Image
          source={{uri:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800"}}
          style={styles.sliderImage}
        />

      </ScrollView>


      {/* TRENDING */}
      <Text style={styles.sectionTitle}>
        🔥 Trending Now
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft:20 }}
      >

        {trending.map((item) => {

          const cartItem = cart.find(i => i._id === item._id);

          return (

            <View key={item._id} style={styles.foodCard}>

              <Image
                source={{ uri:item.image }}
                style={styles.foodImage}
              />

              <Text style={styles.foodName}>
                {item.name}
              </Text>

              <Text style={styles.foodPrice}>
                ₹{item.price}
              </Text>

              {!item.isAvailable && (
                <Text style={styles.outOfStock}>
                  OUT OF STOCK
                </Text>
              )}

              {cartItem ? (

                <View style={styles.qtyBox}>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      item.isAvailable && decreaseQty(item._id)
                    }
                  >
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyNumber}>
                    {cartItem.quantity}
                  </Text>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      item.isAvailable && increaseQty(item._id)
                    }
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>

                </View>

              ) : (

                <TouchableOpacity
                  style={[
                    styles.addButton,
                    !item.isAvailable && styles.disabledButton
                  ]}
                  disabled={!item.isAvailable}
                  onPress={() => addToCart(item)}
                >
                  <Text style={styles.addText}>
                    ADD
                  </Text>
                </TouchableOpacity>

              )}

            </View>

          );

        })}

      </ScrollView>


      {/* CATEGORY SECTION */}
      <Text style={styles.sectionTitle}>
        Categories
      </Text>

      <FlatList
        data={categories}
        scrollEnabled={false}
        keyExtractor={(item) => item._id}

        renderItem={({ item }) => (

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate("Menu", {
                categoryId: item._id,
                categoryName: item.name
              })
            }
          >

            <View style={styles.categoryCard}>

              <Image
                source={{ uri: getCategoryImage(item.name) }}
                style={styles.categoryImage}
              />

              <View style={styles.categoryTextBox}>

                <Text style={styles.categoryName}>
                  {item.name}
                </Text>

                <Text style={styles.categorySubtitle}>
                  Explore delicious {item.name}
                </Text>

              </View>

            </View>

          </TouchableOpacity>

        )}
      />

    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#f6f7fb"
  },

  header:{
    padding:20,
    paddingTop:50,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30
  },

  headerTitle:{
    fontSize:28,
    fontWeight:"bold",
    color:"#fff"
  },

  headerSub:{
    color:"#fff",
    marginBottom:15
  },

  search:{
    backgroundColor:"#fff",
    padding:12,
    borderRadius:12
  },

  slider:{
    marginTop:20,
    paddingLeft:20
  },

  sliderImage:{
    width:260,
    height:150,
    borderRadius:20,
    marginRight:15
  },

  sectionTitle:{
    fontSize:22,
    fontWeight:"bold",
    margin:20
  },

  categoryCard:{
    flexDirection:"row",
    backgroundColor:"#fff",
    marginHorizontal:20,
    marginBottom:15,
    padding:15,
    borderRadius:18,
    alignItems:"center",

    shadowColor:"#000",
    shadowOpacity:0.1,
    shadowRadius:8,
    shadowOffset:{width:0,height:4},

    elevation:4
  },

  categoryImage:{
    width:70,
    height:70,
    borderRadius:35,
    marginRight:15
  },

  categoryTextBox:{
    flex:1
  },

  categoryName:{
    fontSize:18,
    fontWeight:"bold"
  },

  categorySubtitle:{
    color:"#777",
    marginTop:3
  },

  foodCard:{
    backgroundColor:"#fff",
    width:170,
    marginRight:15,
    borderRadius:20,
    padding:12,

    shadowColor:"#000",
    shadowOpacity:0.15,
    shadowRadius:8,
    shadowOffset:{width:0,height:5},

    elevation:5
  },

  foodImage:{
    width:"100%",
    height:110,
    borderRadius:12
  },

  foodName:{
    fontWeight:"600",
    marginTop:6
  },

  foodPrice:{
    color:"#ff6b00",
    fontWeight:"bold"
  },

  outOfStock:{
    color:"red",
    fontWeight:"bold",
    marginTop:4,
    fontSize:12
  },

  addButton:{
    marginTop:8,
    backgroundColor:"#ff6b00",
    paddingVertical:6,
    borderRadius:8,
    alignItems:"center"
  },

  disabledButton:{
    backgroundColor:"#ccc"
  },

  addText:{
    color:"#fff",
    fontWeight:"bold"
  },

  qtyBox:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    marginTop:8
  },

  qtyBtn:{
    backgroundColor:"#ff6b00",
    paddingHorizontal:10,
    paddingVertical:4,
    borderRadius:6
  },

  qtyText:{
    color:"#fff",
    fontSize:16,
    fontWeight:"bold"
  },

  qtyNumber:{
    marginHorizontal:10,
    fontWeight:"bold"
  }

});