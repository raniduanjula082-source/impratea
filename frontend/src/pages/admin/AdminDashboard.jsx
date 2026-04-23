import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/" />;
  }

  return (
    <div className="container" style={{padding: '5rem 5%', minHeight: '80vh'}}>
      <h1 className="title-huge" style={{fontSize: '4rem'}}>Admin Control</h1>
      <p className="subtitle">Manage the TEA business securely.</p>
      
      <div className="product-grid" style={{marginTop: '3rem'}}>
        <div className="product-card" style={{background: 'var(--brand-yellow)', minHeight: '200px'}}>
          <div className="product-info" style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%'}}>
            <h3 style={{fontSize: '2rem'}}>Manage Products</h3>
            <p style={{marginBottom: '1rem'}}>Add, remove or update your blends.</p>
            <Link to="/admin/products" className="btn btn-secondary" style={{borderColor: '#1a1a1a', color: '#1a1a1a'}}>Go to Products</Link>
          </div>
        </div>

        <div className="product-card" style={{background: 'var(--brand-pink)', color: 'white', minHeight: '200px'}}>
          <div className="product-info" style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%'}}>
            <h3 style={{fontSize: '2rem', color: 'white'}}>View Orders</h3>
            <p style={{marginBottom: '1rem', color: 'rgba(255,255,255,0.9)'}}>See what customers are buying.</p>
            <Link to="/admin/orders" className="btn btn-secondary" style={{borderColor: 'white', color: 'white'}}>Go to Orders</Link>
          </div>
        </div>

        <div className="product-card" style={{background: 'var(--brand-blue)', color: 'white', minHeight: '200px'}}>
          <div className="product-info" style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%'}}>
            <h3 style={{fontSize: '2rem', color: 'white'}}>Manage Users</h3>
            <p style={{marginBottom: '1rem', color: 'rgba(255,255,255,0.9)'}}>Handle user activity & access.</p>
            <Link to="/admin/users" className="btn btn-secondary" style={{borderColor: 'white', color: 'white'}}>Go to Users</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
