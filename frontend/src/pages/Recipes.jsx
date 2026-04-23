import React from 'react';

export default function Recipes() {
  const recipes = [
    {
      id: 1,
      title: "Iced Passion Lemonade",
      desc: "A bold, tangy collision of bright hibiscus and sweet citrus. Perfect for hot summer afternoons.",
      image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=600",
      color: "var(--brand-pink)",
      textColor: "white",
      ingredients: ["2 bags Passion Herbal Tea", "1/2 cup boiling water", "1/2 cup cold lemonade", "Ice cubes", "Lemon slices for garnish"],
      steps: [
        "Steep the tea bags in boiling water for 5 minutes.",
        "Remove bags and allow the deep red tea concentrate to cool.",
        "Fill a tall glass to the brim with ice.",
        "Pour the cooled tea over the ice, then top aggressively with lemonade. Stir gently and garnish."
      ]
    },
    {
      id: 2,
      title: "Spiced Chai Latte",
      desc: "Rich, unapologetically spicy black tea wrapped in a creamy, velvety foam.",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600",
      color: "var(--brand-yellow)",
      textColor: "#1a1a1a",
      ingredients: ["1 bag Chai Classic", "1/2 cup boiling water", "1/2 cup milk or oat milk", "1 tbsp honey or maple syrup", "Dash of cinnamon"],
      steps: [
        "Steep the Chai Classic bag in boiling water for 5 minutes to extract maximum spice.",
        "While the tea brews, heat and sharply froth your milk.",
        "Stir your honey into the hot tea concentrate.",
        "Top with the frothed milk and a heavy-handed dusting of cinnamon."
      ]
    },
    {
      id: 3,
      title: "Matcha Mint Cooler",
      desc: "An earthy, vibrant green tea explosion paired with crisp mint.",
      image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600",
      color: "var(--brand-green)",
      textColor: "white",
      ingredients: ["2 bags Zen Green Tea", "1 cup hot (not boiling) water", "Fresh mint leaves", "1 tsp agave nectar", "Sparkling water"],
      steps: [
        "Steep the Zen Green Tea bags in hot water for 3 minutes.",
        "Muddle the fresh mint leaves with agave nectar in the bottom of a glass.",
        "Fill the glass with ice.",
        "Pour the brewed green tea over the ice, leaving an inch at the top.",
        "Top off with sparkling water for a refreshing fizz."
      ]
    }
  ];

  return (
    <div style={{minHeight: '80vh'}}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #005A3C 0%, #003d29 100%)', 
        padding: '6rem 5%', 
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 className="title-huge">Mix It Up.</h1>
        <p className="subtitle" style={{margin: '0 auto', color: 'rgba(255,255,255,0.9)'}}>
          Break the rules of tea. Here are wildly delicious concoctions to elevate your daily brew.
        </p>
      </div>

      {/* Recipes Feed */}
      <div className="container" style={{padding: '5rem 0'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: '5rem'}}>
          {recipes.map((recipe, index) => (
            <div key={recipe.id} style={{
              display: 'flex', 
              flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
              gap: '4rem',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              {/* Recipe Image */}
              <div style={{flex: 1, minWidth: '300px'}}>
                <div style={{
                  position: 'relative', 
                  borderRadius: '24px', 
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  aspectRatio: '4/5'
                }}>
                  <img src={recipe.image} alt={recipe.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                  <div style={{
                    position: 'absolute', 
                    top: 0, left: 0, right: 0, bottom: 0, 
                    background: `linear-gradient(to top, ${recipe.color} 0%, transparent 60%)`,
                    opacity: 0.8
                  }}></div>
                  <h2 style={{
                    position: 'absolute', 
                    bottom: '2rem', left: '2rem', right: '2rem', 
                    color: recipe.textColor, 
                    fontSize: '2.5rem', 
                    lineHeight: 1.1,
                    fontFamily: 'var(--font-serif)'
                  }}>
                    {recipe.title}
                  </h2>
                </div>
              </div>

              {/* Recipe Info */}
              <div style={{flex: 1, minWidth: '300px'}}>
                <p style={{fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem'}}>
                  {recipe.desc}
                </p>

                <div style={{background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-sm)'}}>
                  <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--brand-green)'}}>What You Need</h3>
                  <ul style={{listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                    {recipe.ingredients.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--brand-green)'}}>How to Make It</h3>
                  <ol style={{paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    {recipe.steps.map((step, i) => (
                      <li key={i} style={{lineHeight: 1.6}}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
