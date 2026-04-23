import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normally this would dispatch an axios POST to backend
    // Since we don't have a contact model, we mock success.
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container" style={{padding: '5rem 5%', minHeight: '80vh', display: 'flex', flexWrap: 'wrap', gap: '4rem'}}>
      
      {/* Left Text Side */}
      <div style={{flex: 1, minWidth: '300px'}}>
        <h1 className="title-huge" style={{fontSize: '4.5rem', color: 'var(--brand-pink)'}}>Let's Talk.</h1>
        <p className="subtitle" style={{marginTop: '1rem', fontSize: '1.3rem'}}>
          Whether you have a question about our bold blends, your recent order, or just want to tell us how much you love tea—drop us a line.
        </p>
        
        <div style={{marginTop: '3rem'}}>
          <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>Customer Support</h3>
          <p style={{color: 'var(--text-secondary)'}}>Email: hello@impratea.com</p>
          <p style={{color: 'var(--text-secondary)'}}>Phone: 1-800-TEA-TIME</p>
          <p style={{color: 'var(--text-secondary)'}}>Hours: Mon-Fri, 9am - 5pm EST</p>
        </div>
      </div>

      {/* Right Form Side */}
      <div style={{flex: 1, minWidth: '300px', background: 'white', padding: '3rem', borderRadius: '24px', boxShadow: 'var(--shadow-lg)'}}>
        {submitted ? (
          <div style={{textAlign: 'center', padding: '4rem 0'}}>
            <h2 style={{color: 'var(--brand-green)', fontSize: '2rem', marginBottom: '1rem'}}>Message Sent!</h2>
            <p>We'll brew over your thoughts and get back to you soon.</p>
            <button onClick={() => setSubmitted(false)} className="btn btn-secondary" style={{marginTop: '2rem'}}>Send Another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input 
                type="email" 
                className="form-input" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">What's on your mind?</label>
              <textarea 
                className="form-input" 
                style={{height: '150px', resize: 'vertical'}}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Send Message</button>
          </form>
        )}
      </div>

    </div>
  );
}
