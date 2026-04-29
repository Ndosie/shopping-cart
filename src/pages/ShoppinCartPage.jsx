import { useLoaderData } from "react-router-dom";
import { getCartProducts } from "../services/cart.service";

export function loader() {
  const products = getCartProducts();
  return { products };
}

export default function ShoopingCartPage() {
  const { products } = useLoaderData();

  return (
    <div>
      <p>Your shooping cart</p>
      {products.length === 0 ? (
        <p>No products in the cart</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <p>{product.title}</p>
            <p>
              {product.quantity} * {product.price}{" "}
              {Number(product.quantity) * product.price}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
