import { StripeProvider } from "@stripe/stripe-react-native";
import AppNavigator from "./src/navigation/AppNavigator";
import { CartProvider } from "./src/context/CartContext";

export default function App() {
  return (
    <StripeProvider publishableKey="pk_test_51T3LQlDH6xgpHcqofw8VZvofNX2C623mdLPxWvIyMGka0qRQk2TJIOE4mnOoFNObeNsThuTYZRCjZS7dQvNJsMyw00kHT5IvyQ">
      <CartProvider>
        <AppNavigator />
      </CartProvider>
    </StripeProvider>
  );
}
