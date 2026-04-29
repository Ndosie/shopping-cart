import { Form } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col gap-3 w-80 bg-white rounded-3xl p-6">
      <img class="" src={product.image} />
      <div className="flex flex-col gap-1 p-2">
        <h3 className="text-center text-gray-900 font-bold">{product.title}</h3>
        <p className="text-center text-m text-gray-700">${product.price}</p>
        <Form className="flex flex-col gap-3">
          <div className="flex gap-3 justify-center">
            <button className="rounded-md bg-sky-500 hover:bg-sky-700 text-white font-bold p-3 size-10">
              -
            </button>
            <input
              type="number"
              className="border border-sky-500 focus:outline-none focus:border-sky-700 rounded-md p-1 text-center"
            />
            <button className="rounded-md bg-sky-500 hover:bg-sky-700 text-white font-bold p-2 size-10">
              +
            </button>
          </div>
          <button className="bg-sky-500 hover:bg-sky-700 text-white font-bold rounded-md p-2">
            Add to Cart
          </button>
        </Form>
      </div>
    </div>
  );
}
