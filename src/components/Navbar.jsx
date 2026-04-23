import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <div>
      <div>
        <h1>Esther Shop</h1>
        <Link to="/">Home</Link>
        <Link to="shop">Shop</Link>
      </div>
      <div>
        <Link to="cart">Shopping Cart</Link>
      </div>
    </div>
  );
}
