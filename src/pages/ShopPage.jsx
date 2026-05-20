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
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Our Products</h1>
      <div className="grid grid-cols-2 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
