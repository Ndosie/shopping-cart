const cart = [];

export const addProduct = (product) => {
  cart.push(product);
};

export const getCartProducts = () => {
  return cart;
};
