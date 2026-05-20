import { deleteProduct, editProduct } from "../services/cart.service";

export default function CartItem({ product, onCartChange }) {
  const quantity = Number(product.quantity);
  const amount = quantity * Number(product.price);

  const updateQuantity = (newQuantity) => {
    editProduct(product.id, newQuantity);
    onCartChange();
  };

  const deleteItem = (id) => {
    deleteProduct(id);
    onCartChange();
  };

  return (
    <div className="flex py-6">
      <div className="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
        <img
          src={product.image}
          alt={product.title}
          className="size-full object-cover"
        />
      </div>
      <div className="ml-4 flex flex-1 flex-col gap-1.5">
        <div className="flex justify-between text-base font-small text-gray-900">
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            disabled={quantity <= 1 ? true : false}
            onClick={() => updateQuantity(quantity - 1)}
            className="rounded-md bg-gray-400 hover:bg-gray-500 text-white font-bold p-3 size-8 flex items-center justify-center"
          >
            -
          </button>
          <input
            type="number"
            name="quantity"
            onChange={(e) => updateQuantity(e.target.value)}
            value={quantity}
            className="border border-gray-400 focus:outline-none focus:border-gray-500 rounded-md text-base text-center"
          />
          <button
            type="button"
            onClick={() => updateQuantity(quantity + 1)}
            className="rounded-md bg-gray-400 hover:bg-gray-500 text-white font-bold p-2 size-8 flex items-center justify-center"
          >
            +
          </button>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <p className="text-gray-600 font-bold">Amount ${amount}</p>
          <div className="flex">
            <button
              type="button"
              className="font-medium text-indigo-600 hover:text-indigo-500"
              onClick={() => deleteItem(product.id)}
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
