import React from 'react';

export default function StoreLocator() {
  return (
    <div style={{minHeight: '80vh', backgroundColor: '#f9f9f9'}}>
      
      {/* Hero Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--brand-blue) 0%, #004d80 100%)', 
        padding: '6rem 5%', 
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 className="title-huge" style={{color: 'white'}}>Find Our Roots.</h1>
        <p className="subtitle" style={{margin: '0 auto', color: 'rgba(255,255,255,0.9)'}}>
          Experience the bold flavors of Impratea directly from our headquarters in Sri Lanka. 
        </p>
      </div>

      <div className="container" style={{padding: '5rem 0'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '3rem'}}>
          
          {/* Location Info & Map Container */}
          <div style={{flex: 1, minWidth: '350px'}}>
            <div style={{
              backgroundColor: 'white', 
              padding: '3rem', 
              borderRadius: '24px', 
              boxShadow: 'var(--shadow-lg)',
              marginBottom: '3rem'
            }}>
              <h2 style={{fontSize: '2.5rem', fontFamily: 'var(--font-serif)', color: 'var(--brand-green)', marginBottom: '1.5rem'}}>Impratea Headquarters</h2>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.2rem'}}>
                <p>📍 <strong>Address:</strong><br/>121A Biyagama Rd,<br/>Peliyagoda, Colombo,<br/>Sri Lanka</p>
                <p>🕒 <strong>Hours:</strong><br/>Monday - Friday: 8:00 AM - 6:00 PM<br/>Weekends: Closed for harvesting</p>
                <p>📞 <strong>Phone:</strong><br/>+94 11 2 345 678</p>
              </div>
            </div>

            {/* Google Map Embed */}
            <div style={{borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)'}}>
              <iframe 
                width="100%" 
                height="400" 
                frameBorder="0" 
                scrolling="no" 
                marginHeight="0" 
                marginWidth="0" 
                id="gmap_canvas" 
                src="https://maps.google.com/maps?q=121A%20Biyagama%20Rd,%20Peliyagoda,%20Colombo,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Google Maps Impratea HQ Location">
              </iframe>
            </div>
          </div>

          {/* Video Container */}
          <div style={{flex: 1, minWidth: '350px'}}>
            <h2 style={{fontSize: '2.5rem', fontFamily: 'var(--font-serif)', color: 'var(--brand-yellow)', marginBottom: '1.5rem'}}>The Ceylon Experience</h2>
            <p style={{fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem'}}>
              Our tea isn't born in a factory. It is meticulously hand-plucked from the luscious, mist-covered mountains of the Ceylon tea industry in Sri Lanka. Watch the vibrant, colorful journey from the peak to your cup.
            </p>

            <div style={{
              borderRadius: '24px', 
              overflow: 'hidden', 
              boxShadow: 'var(--shadow-lg)', 
              paddingTop: '56.25%', 
              position: 'relative',
              backgroundColor: '#000'
            }}>
              <iframe 
                style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
                src="https://www.youtube.com/embed/kzja1yFWOT0?autoplay=0&mute=0&controls=1&rel=0" 
                title="Ceylon Tea Industry Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen>
              </iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
