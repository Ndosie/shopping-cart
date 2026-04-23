import { useLoaderData } from "react-router-dom";
import { getProducts } from "../services/product.service";
import ProductCard from "../components/ProductCard";

export async function loader() {
  const products = await getProducts();
  return products;
}

export default function ShopPage() {
  const products = useLoaderData();

  return (
    <div>
      <h1>Our Products</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
