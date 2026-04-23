import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1a1a1a', 
      color: '#fcf9f2', 
      padding: '5rem 5% 2rem',
      marginTop: 'auto'
    }}>
      <div style={{
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '3rem',
        marginBottom: '4rem'
      }}>
        
        {/* Brand Section */}
        <div>
          <h2 style={{fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--brand-yellow)', marginBottom: '1rem', letterSpacing: '-1px'}}>IMPRATEA</h2>
          <p style={{color: '#999', lineHeight: '1.6'}}>
            Brew the unexpected. Unapologetic blends crafted to awaken your senses.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h3 style={{fontSize: '1.2rem', marginBottom: '1.5rem', color: 'white'}}>Explore</h3>
          <ul style={{display: 'flex', flexDirection: 'column', gap: '0.8rem'}}>
            <li><Link to="/products" style={{color: '#999'}}>Shop All Blends</Link></li>
            <li><Link to="/about" style={{color: '#999'}}>Our Story</Link></li>
            <li><Link to="/recipes" style={{color: '#999'}}>Tea Recipes</Link></li>
            <li><Link to="#" style={{color: '#999'}}>Sustainability</Link></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 style={{fontSize: '1.2rem', marginBottom: '1.5rem', color: 'white'}}>Support</h3>
          <ul style={{display: 'flex', flexDirection: 'column', gap: '0.8rem'}}>
            <li><Link to="/contact" style={{color: '#999'}}>Contact Us</Link></li>
            <li><Link to="#" style={{color: '#999'}}>FAQs</Link></li>
            <li><Link to="#" style={{color: '#999'}}>Shipping & Returns</Link></li>
            <li><Link to="/store-locator" style={{color: '#999'}}>Store Locator</Link></li>
          </ul>
        </div>

        {/* Newsletter / Social */}
        <div>
          <h3 style={{fontSize: '1.2rem', marginBottom: '1.5rem', color: 'white'}}>Stay Connected</h3>
          <p style={{color: '#999', marginBottom: '1rem'}}>Subscribe for bold flavors and new drops.</p>
          <div style={{display: 'flex', gap: '0.5rem', marginBottom: '2rem'}}>
            <input 
              type="email" 
              placeholder="Your email" 
              style={{
                flex: 1, 
                padding: '0.8rem 1rem', 
                borderRadius: '50px', 
                border: 'none', 
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }} 
            />
            <button className="btn btn-primary" style={{padding: '0.8rem 1.5rem'}}>Join</button>
          </div>
          
          <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
            <a href="#" style={{display: 'flex'}} aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" style={{display: 'flex'}} aria-label="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#25D366" fillRule="evenodd" clipRule="evenodd">
                <path d="M12.016 2.015c-5.514 0-9.998 4.484-9.998 9.998 0 1.758.455 3.456 1.32 4.957l-1.417 5.176 5.297-1.39C8.69 21.6 10.334 22 12.016 22c5.513 0 9.997-4.484 9.997-9.987S17.529 2.015 12.016 2.015M17.067 15.65c-.244.68-1.408 1.258-1.936 1.32-.489.057-1.127.202-3.14-.63-2.433-1.002-3.987-3.479-4.108-3.644-.122-.164-.98-1.304-.98-2.489s.61-1.748.825-1.97c.214-.223.468-.278.621-.278.152 0 .305.001.442.007.142.006.331-.054.517.394.195.467.669 1.636.73 1.76.061.124.102.268.026.42-.077.151-.117.245-.234.382-.116.136-.245.302-.351.408-.117.116-.24.244-.105.476.134.232.597.986 1.282 1.597.886.787 1.624 1.031 1.85 1.147.227.116.357.1.488-.046.131-.144.571-.663.722-.89.151-.227.302-.191.507-.116.205.076 1.302.613 1.526.726.224.113.373.169.428.263.055.093.055.538-.189 1.218"/>
              </svg>
            </a>
            <a href="#" style={{display: 'flex'}} aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#FF0000">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div style={{
        borderTop: '1px solid #333', 
        paddingTop: '2rem', 
        display: 'flex', 
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        color: '#666',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Impratea. All rights reserved.</p>
        <div style={{display: 'flex', gap: '1.5rem'}}>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
