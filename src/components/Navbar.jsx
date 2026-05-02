import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { getCartProducts } from "../services/cart.service";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(getCartProducts());

  useEffect(() => {
    const fetchCartItems = () => {
      setCartItems(getCartProducts());
    };
    fetchCartItems();
  });

  return (
    <div className="bg-white shadow px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 className="text-lg font-bold text-blue-600 leading-tight">
          Esther's Shop
        </h1>
        <Link to="/">Home</Link>
        <Link to="shop">Shop</Link>
      </div>
      <div className="relative">
        <button onClick={() => navigate("/cart")}>
          <ShoppingCart size={30} />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
