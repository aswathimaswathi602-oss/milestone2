import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand"><span className="brand-mark">S</span> shopnest</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Shop</NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart <span className="cart-badge">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
