const URL = "http://localhost:9000/cart";

export const addToCart = async (productId, quantity = 1) => {
  const response = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  return response.json();
};

export const updateCartItem = async (cartItemId, quantity) => {
  const response = await fetch(`${URL}/${cartItemId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  return response.json();
};

export const removeFromCart = async (cartItemId) => {
  const response = await fetch(`${URL}/${cartItemId}`, {
    method: "DELETE",
  });
  return response.json();
};

export const clearCart = async () => {
  const response = await fetch(URL, {
    method: "DELETE",
  });
  return response.json();
};
