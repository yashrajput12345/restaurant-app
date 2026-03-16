import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SelectAddressScreen({ navigation }) {

  const [address, setAddress] = useState("");
  const [addresses, setAddresses] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {

    const saved = await AsyncStorage.getItem("addresses");

    if (saved) {
      setAddresses(JSON.parse(saved));
    }

  };

  const saveAddresses = async (updated) => {

    setAddresses(updated);

    await AsyncStorage.setItem(
      "addresses",
      JSON.stringify(updated)
    );

  };

  const addAddress = async () => {

    if (!address.trim()) {
      Alert.alert("Error", "Enter address");
      return;
    }

    let updated;

    if (editIndex !== null) {

      updated = [...addresses];
      updated[editIndex] = address;

      setEditIndex(null);

    } else {

      updated = [...addresses, address];

    }

    saveAddresses(updated);

    setAddress("");

  };

  const deleteAddress = (index) => {

    const updated = addresses.filter((_, i) => i !== index);

    saveAddresses(updated);

  };

  const editAddress = (index) => {

    setAddress(addresses[index]);
    setEditIndex(index);

  };

  const selectAddress = (selected) => {

    navigation.navigate("Main", {
      screen: "Cart",
      params:{ selectedAddress:selected }
    });

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Select Delivery Address
      </Text>

      <FlatList
        data={addresses}
        keyExtractor={(item,index)=>index.toString()}

        renderItem={({ item, index }) => (

          <View style={styles.addressCard}>

            <TouchableOpacity
              onPress={() => selectAddress(item)}
            >
              <Text style={styles.addressText}>
                📍 {item}
              </Text>
            </TouchableOpacity>

            <View style={styles.actions}>

              <TouchableOpacity
                onPress={() => editAddress(index)}
              >
                <Text style={styles.edit}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => deleteAddress(index)}
              >
                <Text style={styles.delete}>
                  Delete
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        )}
      />

      <TextInput
        placeholder="Enter address"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
        multiline
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={addAddress}
      >
        <Text style={styles.addText}>
          {editIndex !== null ? "Update Address" : "Add Address"}
        </Text>
      </TouchableOpacity>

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
    marginBottom:20
  },

  addressCard:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:10,
    marginBottom:10
  },

  addressText:{
    fontSize:15
  },

  actions:{
    flexDirection:"row",
    marginTop:8
  },

  edit:{
    color:"#3498db",
    marginRight:15
  },

  delete:{
    color:"#e74c3c"
  },

  input:{
    marginTop:15,
    backgroundColor:"#fff",
    padding:12,
    borderRadius:10,
    height:80,
    textAlignVertical:"top"
  },

  addBtn:{
    marginTop:10,
    backgroundColor:"#ff6b00",
    padding:15,
    borderRadius:10,
    alignItems:"center"
  },

  addText:{
    color:"#fff",
    fontWeight:"bold"
  }

});