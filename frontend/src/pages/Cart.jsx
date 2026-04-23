import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import axios from 'axios';

export default function Cart() {
  const { cart, removeFromCart, clearCart, user } = useContext(AuthContext);
  const [checkedOut, setCheckedOut] = useState(false);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login to checkout");
      return;
    }
    
    try {
      await axios.post('http://localhost:8080/api/orders', {
        userId: user.sub,
        items: cart,
        totalAmount: total
      });
      clearCart();
      setCheckedOut(true);
    } catch (err) {
      alert("Checkout failed. Is backend running?");
    }
  };

  if (checkedOut) {
    return (
      <div className="container" style={{textAlign: 'center', padding: '10vh 0'}}>
        <h1 className="title-huge" style={{color: 'var(--brand-green)'}}>Order Confirmed!</h1>
        <p className="subtitle" style={{margin: '2rem auto'}}>Get ready for a bold tea experience.</p>
        <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1 className="section-title" style={{textAlign: 'left', marginTop: 0}}>Your Cart</h1>
      
      {cart.length === 0 ? (
        <div>
          <p className="subtitle">Your cart is feeling a little empty.</p>
          <Link to="/products" className="btn btn-primary">Shop Blends</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.productId} className="cart-item">
                <img src={item.imageUrl} alt={item.name} className="cart-item-img" style={{mixBlendMode: 'multiply'}} />
                <div className="cart-item-info">
                  <h3 className="cart-item-title">{item.name}</h3>
                  <p style={{color: 'var(--text-secondary)'}}>Qty: {item.quantity}</p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.productId)} style={{background: 'none', border: 'none', color: 'red', cursor: 'pointer', marginTop: '0.5rem'}}>
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div style={{margin: '1.5rem 0'}}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span style={{color: 'var(--brand-green)'}}>${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="btn btn-primary" style={{width: '100%'}}>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
