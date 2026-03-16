import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // ⭐ Load cart when app starts
  useEffect(() => {
    loadCart();
  }, []);

  // ⭐ Save cart whenever it changes
  useEffect(() => {
    saveCart();
  }, [cart]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem("cart");

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log("Cart load error:", error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.log("Cart save error:", error);
    }
  };

  const addToCart = (item) => {

    setCart(prevCart => {

      const existingItem = prevCart.find(i => i._id === item._id);

      if (existingItem) {

        return prevCart.map(i =>
          i._id === item._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );

      } else {

        return [...prevCart, { ...item, quantity: 1 }];

      }

    });

  };

  const increaseQty = (id) => {

    setCart(prevCart =>
      prevCart.map(item =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  };

  const decreaseQty = (id) => {

    setCart(prevCart =>
      prevCart
        .map(item =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );

  };

  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
