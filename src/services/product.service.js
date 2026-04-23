export async function getProducts() {
  return fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      throw error;
    });
}
