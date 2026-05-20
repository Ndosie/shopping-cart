let cart = [];

export const addProduct = (product) => {
  const available = cart.find((p) => p.id === product.id);
  if (available) {
    available.quantity = Number(available.quantity) + Number(product.quantity);
    return;
  }
  cart.push(product);
};

export const editProduct = (id, quantity) => {
  const available = cart.findLast((p) => p.id === id);
  if (!available) return null;
  available.quantity = quantity;
};

export const getCartProducts = () => {
  return cart;
};

export const deleteProduct = (id) => {
  if (!id) return;
  cart = cart.filter((p) => p.id !== id);
};
