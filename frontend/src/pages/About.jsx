import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      {/* Hero Header */}
      <div style={{
        background: 'var(--brand-pink)', 
        color: 'white', 
        padding: '8rem 5%', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative Blob */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          backgroundColor: '#d13a73',
          borderRadius: '50%',
          filter: 'blur(50px)',
          zIndex: 0
        }}></div>

        <div style={{position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto'}}>
          <h1 className="title-huge" style={{color: 'white'}}>We don't do boring.</h1>
          <p className="subtitle" style={{color: 'rgba(255,255,255,0.9)', margin: '0 auto', fontSize: '1.4rem'}}>
            Our story isn't a quiet afternoon garden party. It's an unapologetic pursuit of bold flavors, unexpected ingredients, and breaking the traditional rules of tea.
          </p>
        </div>
      </div>

      {/* Origin Story Section */}
      <div className="container" style={{padding: '6rem 0'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center'}}>
          <div style={{flex: 1, minWidth: '300px'}}>
            <h2 style={{fontSize: '3rem', fontFamily: 'var(--font-serif)', color: 'var(--brand-green)', marginBottom: '1.5rem', lineHeight: '1.1'}}>
              Born to challenge the <br/>status quo.
            </h2>
            <p style={{color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem'}}>
              It started with a simple question: Why does tea have to be so... quiet? We wanted to build a brand that hits your senses with a tidal wave of flavor. 
            </p>
            <p style={{color: 'var(--text-secondary)', fontSize: '1.1rem'}}>
              From the very first batch of aggressively spiced chai to our vibrant hibiscus infusions, we've sourced ingredients from the edges of the earth just to see what happens when you mix them together.
            </p>
          </div>
          <div style={{flex: 1, minWidth: '300px', position: 'relative'}}>
            {/* Color block backing */}
            <div style={{position: 'absolute', top: '20px', left: '-20px', right: '20px', bottom: '-20px', backgroundColor: 'var(--brand-yellow)', borderRadius: '24px', zIndex: 0}}></div>
            <img 
              src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800" 
              alt="Tea harvesting" 
              style={{position: 'relative', zIndex: 1, width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-lg)'}} 
            />
          </div>
        </div>
      </div>

      {/* Middle Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--brand-purple) 0%, #4a215d 100%)', 
        padding: '5rem 5%', 
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{fontSize: '2.5rem', color: 'white', marginBottom: '1rem'}}>100% Unapologetic Ingredients.</h2>
        <p style={{maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem'}}>
          We only use botanicals, spices, and leaves that pack a punch. No artificial nonsense, just raw, vibrant nature.
        </p>
      </div>

      {/* The Future Section */}
      <div className="container" style={{padding: '6rem 0'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', flexDirection: 'row-reverse'}}>
          <div style={{flex: 1, minWidth: '300px'}}>
            <h2 style={{fontSize: '3rem', fontFamily: 'var(--font-serif)', color: 'var(--brand-green)', marginBottom: '1.5rem', lineHeight: '1.1'}}>
              Brewing up <br/>the future.
            </h2>
            <p style={{color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem'}}>
              Our mission isn't over. We're constantly experimenting, blending, and tasting to find the next drop that will completely change how you view your morning cup.
            </p>
            <Link to="/products" className="btn btn-secondary">Join the Journey</Link>
          </div>
          <div style={{flex: 1, minWidth: '300px', position: 'relative'}}>
            <div style={{position: 'absolute', top: '20px', right: '-20px', left: '20px', bottom: '-20px', backgroundColor: 'var(--brand-blue)', borderRadius: '24px', zIndex: 0}}></div>
            <img 
              src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800" 
              alt="Tea blending" 
              style={{position: 'relative', zIndex: 1, width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-lg)'}} 
            />
          </div>
        </div>
      </div>

    </div>
  );
}
