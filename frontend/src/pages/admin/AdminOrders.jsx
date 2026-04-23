import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminOrders() {
  const { user, token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
        const res = await axios.get('http://localhost:8080/api/orders', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
    } catch (err) {
        console.error("Failed to fetch orders (might be empty/not loaded yet)", err);
    }
  };

  if (!user || user.role !== 'ADMIN') return <Navigate to="/" />;

  return (
    <div className="container" style={{padding: '3rem 5%'}}>
      <h1 className="section-title" style={{textAlign: 'left', marginTop: 0}}>Store Orders</h1>

      {orders.length === 0 ? (
          <p className="subtitle">No orders have been placed yet.</p>
      ) : (
        <div style={{background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
            <thead>
              <tr style={{background: '#fcf9f2', color: 'var(--brand-green)', borderBottom: '2px solid #eee'}}>
                <th style={{padding: '1.5rem'}}>Order ID</th>
                <th style={{padding: '1.5rem'}}>User ID</th>
                <th style={{padding: '1.5rem'}}>Total Amount</th>
                <th style={{padding: '1.5rem'}}>Status</th>
                <th style={{padding: '1.5rem'}}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '1.5rem', fontWeight: 'bold'}}>{order.id.slice(-6)}</td>
                  <td style={{padding: '1.5rem'}}>{order.userId.slice(-6)}</td>
                  <td style={{padding: '1.5rem', color: 'var(--brand-pink)'}}>${order.totalAmount.toFixed(2)}</td>
                  <td style={{padding: '1.5rem'}}>
                      <span style={{padding: '0.25rem 0.75rem', background: 'var(--brand-yellow)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold'}}>
                          {order.status}
                      </span>
                  </td>
                  <td style={{padding: '1.5rem', color: 'var(--text-secondary)'}}>
                      {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
