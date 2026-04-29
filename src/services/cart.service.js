const cart = [];

export const addProduct = (product) => {
  cart.push(product);
  console.log(cart);
};

export const getCartProducts = () => {
  return cart;
};
