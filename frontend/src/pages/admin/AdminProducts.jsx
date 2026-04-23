import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2 } from 'lucide-react';

export default function AdminProducts() {
  const { user, token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  
  // form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/products', {
        name, description, price: parseFloat(price), imageUrl, category, stock: parseInt(stock)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchProducts();
      setName(''); setDescription(''); setPrice(''); setImageUrl(''); setCategory(''); setStock('');
    } catch (err) {
      alert("Failed to add product");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:8080/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchProducts();
      } catch (err) {
        alert("Failed to delete product");
      }
    }
  };

  if (!user || user.role !== 'ADMIN') return <Navigate to="/" />;

  return (
    <div className="container" style={{padding: '3rem 5%'}}>
      <h1 className="section-title" style={{textAlign: 'left', marginTop: 0}}>Manage Products</h1>
      
      <div style={{display: 'flex', gap: '3rem', flexWrap: 'wrap'}}>
        
        {/* ADD PRODUCT FORM */}
        <div style={{flex: 1, minWidth: '300px', background: 'white', padding: '2rem', borderRadius: '24px', boxShadow: 'var(--shadow-md)', height: 'fit-content'}}>
          <h3 style={{marginBottom: '1.5rem', fontSize: '1.5rem'}}>Add New Blend</h3>
          <form onSubmit={handleAddProduct}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" className="form-input" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" value={description} onChange={e => setDescription(e.target.value)} required />
            </div>
            <div style={{display: 'flex', gap: '1rem'}}>
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Price</label>
                <input type="number" step="0.01" className="form-input" value={price} onChange={e => setPrice(e.target.value)} required />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Stock</label>
                <input type="number" className="form-input" value={stock} onChange={e => setStock(e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Image URL</label>
              <input type="text" className="form-input" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category (e.g., green, black, herbal)</label>
              <input type="text" className="form-input" value={category} onChange={e => setCategory(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Publish Product</button>
          </form>
        </div>

        {/* PRODUCT LIST */}
        <div style={{flex: 2, minWidth: '300px'}}>
          <div style={{background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)'}}>
            <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
              <thead>
                <tr style={{background: '#f9f9f9', borderBottom: '2px solid #eee'}}>
                  <th style={{padding: '1.5rem'}}>Image</th>
                  <th style={{padding: '1.5rem'}}>Name</th>
                  <th style={{padding: '1.5rem'}}>Price</th>
                  <th style={{padding: '1.5rem'}}>Cat / Stock</th>
                  <th style={{padding: '1.5rem'}}>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{borderBottom: '1px solid #eee'}}>
                    <td style={{padding: '1rem 1.5rem'}}>
                      <img src={p.imageUrl} alt={p.name} style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px'}} />
                    </td>
                    <td style={{padding: '1rem 1.5rem', fontWeight: 'bold'}}>{p.name}</td>
                    <td style={{padding: '1rem 1.5rem'}}>${p.price.toFixed(2)}</td>
                    <td style={{padding: '1rem 1.5rem'}}>{p.category} / {p.stock}</td>
                    <td style={{padding: '1rem 1.5rem'}}>
                      <button onClick={() => handleDelete(p.id)} style={{background: 'none', border: 'none', color: 'red', cursor: 'pointer'}}>
                        <Trash2 size={24} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
