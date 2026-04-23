import { Link } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const { addToCart } = useContext(AuthContext);

  useEffect(() => {
    // Fetch products to show in featured section
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        if(res.data && res.data.length > 0) {
          // just grab 3 items for featured display
          setFeaturedProducts(res.data.slice(0, 3));
        }
      })
      .catch(err => {
        console.error("Could not fetch products for home page", err);
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="title-huge">Brew the<br/>Unexpected</h1>
          <p className="subtitle">Discover bold, unapologetic blends crafted to awaken your senses and challenge the status quo of tea.</p>
          <Link to="/products" className="btn btn-primary" style={{marginTop: '1rem', fontSize: '1.2rem', padding: '1.2rem 3rem'}}>
            Shop the Collection
          </Link>
        </div>
        <div className="hero-image-container">
          <div className="hero-blob"></div>
          <img src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop" alt="Pouring tea" className="hero-img" style={{borderRadius: '24px', boxShadow: 'var(--shadow-lg)', border: '10px solid white'}} />
        </div>
      </section>

      {/* Colorful Categories Section */}
      <section style={{padding: '6rem 5%', backgroundColor: 'white'}}>
        <h2 className="section-title" style={{color: 'var(--brand-green)'}}>Choose Your Vibe</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
          
          {/* Black Tea Block */}
          <Link to="/products?category=black" style={{textDecoration: 'none'}}>
            <div style={{
              background: 'linear-gradient(135deg, var(--brand-yellow) 0%, #d4a222 100%)',
              borderRadius: '24px',
              padding: '3rem 2rem',
              color: '#1a1a1a',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
              transition: 'transform 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '350px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <img src="/images/ceylon_black.png" alt="Ceylon Black Tea" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.8}} />
              <div style={{position: 'relative', zIndex: 1}}>
                <h3 style={{fontSize: '3rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', color: 'white'}}>Black Tea</h3>
                <p style={{fontSize: '1.2rem', fontWeight: 'bold', color: 'white'}}>Bold & Energizing &rarr;</p>
              </div>
            </div>
          </Link>

          {/* Green Tea Block */}
          <Link to="/products?category=green" style={{textDecoration: 'none'}}>
            <div style={{
              background: 'linear-gradient(135deg, var(--brand-green) 0%, #003d29 100%)',
              borderRadius: '24px',
              padding: '3rem 2rem',
              color: 'white',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
              transition: 'transform 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '350px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <img src="/images/ceylon_green.png" alt="Ceylon Green Tea" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.6}} />
              <div style={{position: 'relative', zIndex: 1}}>
                <h3 style={{fontSize: '3rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem'}}>Green Tea</h3>
                <p style={{fontSize: '1.2rem', fontWeight: 'bold'}}>Crisp & Refreshing &rarr;</p>
              </div>
            </div>
          </Link>

          {/* Herbal Tea Block */}
          <Link to="/products?category=herbal" style={{textDecoration: 'none'}}>
            <div style={{
              background: 'linear-gradient(135deg, var(--brand-pink) 0%, #b23062 100%)',
              borderRadius: '24px',
              padding: '3rem 2rem',
              color: 'white',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
              transition: 'transform 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '350px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <img src="/images/ceylon_herbal.png" alt="Ceylon Herbal Tea" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.8}} />
              <div style={{position: 'relative', zIndex: 1}}>
                <h3 style={{fontSize: '3rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem'}}>Herbal Tea</h3>
                <p style={{fontSize: '1.2rem', fontWeight: 'bold'}}>Soothing & Caffeine-Free &rarr;</p>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* Featured Items Section */}
      <section style={{padding: '5rem 5%', backgroundColor: 'var(--bg-color)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem'}}>
          <h2 style={{fontSize: '3rem', color: 'var(--brand-green)', fontFamily: 'var(--font-serif)', margin: 0}}>Featured Blends</h2>
          <Link to="/products" style={{fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--brand-pink)'}}>View All &rarr;</Link>
        </div>

        <div className="product-grid">
          {featuredProducts.length > 0 ? featuredProducts.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-image-wrap">
                <img src={p.imageUrl} alt={p.name} className="product-img" style={{mixBlendMode: 'multiply'}} />
              </div>
              <div className="product-info">
                <h3 className="product-title">{p.name}</h3>
                <p className="product-desc">{p.description}</p>
                <div className="product-meta">
                  <span className="product-price">${p.price.toFixed(2)}</span>
                  <button onClick={() => addToCart(p)} className="btn btn-secondary" style={{padding: '0.5rem 1rem'}}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <p style={{fontSize: '1.2rem', color: 'var(--text-secondary)'}}>Loading featured blends...</p>
          )}
        </div>
      </section>
      
    </div>
  );
}
