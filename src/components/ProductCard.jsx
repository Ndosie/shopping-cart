import { Form } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div>
      <img src={product.image} />
      <Form>
        <button>-</button>
        <input type="number" />
        <button>+</button>
        <button>Add to Cart</button>
      </Form>
      <h3>{product.title}</h3>
      <p>${product.price}</p>
    </div>
  );
}
