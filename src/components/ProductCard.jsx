import { useState } from "react";
import { Form } from "react-router-dom";
import { addProduct } from "../services/cart.service";

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  if (data.quantity <= 0) {
    alert("Please enter the quantity.");
    return;
  }
  addProduct(data);
}

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="flex flex-col gap-3 w-90 bg-white rounded-3xl p-6">
      <div className="size-80 overflow-hidden rounded-xl">
        <img className="w-full object-fill rounded-xl" src={product.image} />
      </div>
      <div className="flex flex-col gap-1 p-2">
        <h3 className="text-center text-gray-900 font-bold">{product.title}</h3>
        <p className="text-center text-m text-gray-700">${product.price}</p>
        <Form method="post" className="flex flex-col gap-3">
          <input type="hidden" name="id" value={product.id} />
          <input type="hidden" name="title" value={product.title} />
          <input type="hidden" name="price" value={product.price} />
          <input type="hidden" name="image" value={product.image} />
          <div className="flex gap-3 justify-center">
            <button
              type="button"
              disabled={quantity === 0 ? true : false}
              onClick={() => {
                setQuantity(quantity - 1);
              }}
              className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3 size-10 flex items-center justify-center"
            >
              -
            </button>
            <input
              type="number"
              name="quantity"
              onChange={(e) => setQuantity(Number(e.target.value))}
              value={quantity}
              className="border border-indigo-500 focus:outline-none focus:border-indigo-700 rounded-md p-1 text-center"
            />
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-2 size-10 flex items-center justify-center"
            >
              +
            </button>
          </div>
          <button
            type="submit"
            className=" bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-md p-2"
          >
            Add to Cart
          </button>
        </Form>
      </div>
    </div>
  );
}
