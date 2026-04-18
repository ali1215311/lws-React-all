import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import * as cartApi from "../../services/cartAPI";
import { CartContext } from "../context";

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const totalItem = cart.length;
  const totalPrice = cart.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  const {
    error: cartError,
    loading: cartLoading,
    refetch,
  } = useFetch("/cart", setCart);

  const addItem = async (productId, quantity) => {
    const result = await cartApi.addToCart(productId, quantity);
    if (result.success) refetch();
    return result;
  };

  const updateItem = async (cartItemId, newQuantity) => {
    const result = await cartApi.updateCartItem(cartItemId, newQuantity);
    if (result.success) refetch();
    return result;
  };

  const deleteItem = async (cartItemId) => {
    const result = await cartApi.removeFromCart(cartItemId);
    if (result.success) refetch();
    return result;
  };

  return (
    <CartContext
      value={{
        cart,
        totalItem,
        totalPrice,
        setCart,
        cartError,
        cartLoading,
        addItem,
        updateItem,
        deleteItem,
      }}
    >
      {children}
    </CartContext>
  );
};
export default CartProvider;
