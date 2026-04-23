import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(AuthContext);

  useEffect(() => {
    // In a real app we'd fetch from actual backend, but for MVP we might need fallbacks
    // if backend isn't populated.
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        if(res.data && res.data.length > 0) {
          setProducts(res.data);
        } else {
          // fallback mock data if DB empty
          setProducts([
            {id: '1', name: 'Zen Green Tea', description: 'Lemongrass & spearmint.', price: 5.99, imageUrl: 'https://images.unsplash.com/photo-1627492275512-421714bca117?w=300'},
            {id: '2', name: 'Awake English Breakfast', description: 'Bold and malty black tea.', price: 6.49, imageUrl: 'https://images.unsplash.com/photo-1563725515320-eb41295dbcb6?w=300'},
            {id: '3', name: 'Passion Herbal', description: 'Hibiscus, orange peel, rose hips.', price: 5.99, imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=300'},
            {id: '4', name: 'Chai Classic', description: 'Black tea with rich spices.', price: 6.99, imageUrl: 'https://images.unsplash.com/photo-1549888834-3ec93abae044?w=300'}
          ]);
        }
      })
      .catch(err => {
        console.error("Could not fetch products, using mocks", err);
        setProducts([
            {id: '1', name: 'Zen Green Tea', description: 'Lemongrass & spearmint.', price: 5.99, imageUrl: 'https://images.unsplash.com/photo-1627492275512-421714bca117?w=300'},
            {id: '2', name: 'Awake English Breakfast', description: 'Bold and malty black tea.', price: 6.49, imageUrl: 'https://images.unsplash.com/photo-1563725515320-eb41295dbcb6?w=300'},
            {id: '3', name: 'Passion Herbal', description: 'Hibiscus, orange peel, rose hips.', price: 5.99, imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=300'},
            {id: '4', name: 'Chai Classic', description: 'Black tea with rich spices.', price: 6.99, imageUrl: 'https://images.unsplash.com/photo-1549888834-3ec93abae044?w=300'}
        ]);
      });
  }, []);

  return (
    <div style={{minHeight: '80vh'}}>
      <h1 className="section-title">All Blends</h1>
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <div className="product-image-wrap">
              <img src={p.imageUrl} alt={p.name} className="product-img" />
            </div>
            <div className="product-info">
              <h3 className="product-title">{p.name}</h3>
              <p className="product-desc">{p.description}</p>
              <div className="product-meta">
                <span className="product-price">${p.price.toFixed(2)}</span>
                <button onClick={() => addToCart(p)} className="btn btn-secondary" style={{padding: '0.5rem 1rem'}}>
                  Add +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
