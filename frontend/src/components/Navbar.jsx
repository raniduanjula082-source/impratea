import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, cart } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">IMPRATEA</Link>
      <div className="nav-links">
        <Link to="/products" className="nav-link">Shop Blends</Link>
        <Link to="/about" className="nav-link">Our Story</Link>
        <Link to="/recipes" className="nav-link">Recipes</Link>
        {user?.role === 'ADMIN' && (
          <Link to="/admin" className="nav-link" style={{color: 'var(--brand-pink)'}}>Admin Panel</Link>
        )}
      </div>
      <div className="nav-actions">
        {user ? (
          <>
            <span style={{fontWeight: 600}}>Hi, {user.name || user.email.split('@')[0]}</span>
            <button onClick={handleLogout} className="btn-secondary" style={{padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', cursor: 'pointer'}}>
              <LogOut size={20} />
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-link"><User size={24} /></Link>
        )}
        <Link to="/cart" className="cart-icon">
          <ShoppingBag size={24} />
          {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
        </Link>
      </div>
    </nav>
  );
}
