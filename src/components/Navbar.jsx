import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
export default function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 className="text-lg font-bold text-blue-600 leading-tight">
          Esther's Shop
        </h1>
        <Link to="/">Home</Link>
        <Link to="shop">Shop</Link>
      </div>
      <button>
        <ShoppingCart size={30} />
      </button>
    </div>
  );
}
