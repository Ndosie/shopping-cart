import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { getCartProducts } from "../services/cart.service";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import CartItem from "./CartItem";

export default function Navbar() {
  const [cartItems, setCartItems] = useState(getCartProducts());
  const [open, setOpen] = useState(false);
  const subTotal = cartItems.reduce(
    (sum, p) => sum + Number(p.quantity) * p.price,
    0,
  );

  const refreshCart = () => {
    setCartItems([...getCartProducts()]);
  };

  useEffect(() => {
    refreshCart();
  }, []);

  useEffect(() => {
    const fetchCartItems = () => {
      setCartItems(getCartProducts());
    };
    fetchCartItems();
  });

  return (
    <>
      <div className="bg-white shadow px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-lg font-bold text-indigo-600 leading-tight">
            Esther's Shop
          </h1>
          <Link to="/">Home</Link>
          <Link to="shop">Shop</Link>
        </div>
        <div className="relative">
          <button onClick={() => setOpen(true)}>
            <ShoppingCart size={30} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </div>
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
        >
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0  overflow-hidden">
              <DialogPanel
                transition
                className="pointer-events-auto fixed inset-y-0 right-0 w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
              >
                <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl">
                  <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                    <div className="flex items-start justify-between">
                      <DialogTitle className="text-lg font-medium text-gray-900">
                        Shopping Cart
                      </DialogTitle>
                      <div className="ml-3 flex h-7 items-center">
                        <button
                          type="button"
                          onClick={() => setOpen(false)}
                          className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                        >
                          <span className="absolute -inset-0.5" />
                          <span className="sr-only">Close Panel</span>
                          <XMarkIcon aria-hidden="true" className="size-6" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-8">
                      <div className="flow-root divide-y divide-gray-200">
                        {cartItems.length === 0 ? (
                          <p className="mt-0.5 text-sm text-gray-500">
                            No products in the cart
                          </p>
                        ) : (
                          cartItems.map((product) => (
                            <CartItem
                              key={product.id}
                              product={product}
                              onCartChange={refreshCart}
                            />
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                  {cartItems.length > 0 && (
                    <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <p>Subtotal</p>
                        <p>${subTotal.toLocaleString()}</p>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-500">
                        Shipping and taxes to be calculated at checkout.
                      </p>
                      <div className="mt-6">
                        <a
                          href="#"
                          className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700"
                        >
                          Checkout
                        </a>
                      </div>
                      <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                        <p>
                          or{" "}
                          <button
                            className="font-medium text-indigo-600 hover:text-indigo-500"
                            type="button"
                            onClick={() => setOpen(false)}
                          >
                            Continue Shopping
                            <span aria-hidden="true"> &rarr;</span>
                          </button>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </DialogPanel>
            </div>
          </div>
        </DialogBackdrop>
      </Dialog>
    </>
  );
}
