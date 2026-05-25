import React, { useState, useEffect } from 'react';
import { RECIPES_DATA, CATEGORIES } from './data/recipes';
import RecipeCard from './components/RecipeCard';
import Icon from './components/Icon';

export default function App() {
  const [theme, setTheme] = useState("light");
  const [activeCategory, setActiveCategory] = useState("all");
  const [flippedCards, setFlippedCards] = useState({});

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // กรองเมนูอาหารตามหมวดหมู่
  const filteredRecipes = RECIPES_DATA.filter(recipe => {
    return activeCategory === "all" || recipe.category === activeCategory;
  });

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="brand-section">
          <h1 className="brand-title">Aura Bistro</h1>
          <span className="brand-subtitle">Recipe Showcase & Culinary Menu</span>
        </div>

        <div className="controls-section">
          <button 
            className="icon-btn" 
            onClick={toggleTheme}
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} size={18} />
          </button>
        </div>
      </header>

      <nav className="category-bar">
        {CATEGORIES.map(cat => (
          <button 
            key={cat.id} 
            className={`category-tab ${activeCategory === cat.id ? "active" : ""}`}
            onClick={() => {
              setActiveCategory(cat.id);
              setFlippedCards({});
            }}
          >
            {cat.icon === "BookOpen" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>}
            {cat.icon === "Soup" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M12 2v4"/><path d="M8 3.5v1.5"/><path d="M16 3.5v1.5"/></svg>}
            {cat.icon === "Salad" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0-9-9c0 1.48.36 2.87 1 4.1L3 21l4.9-1c1.23.64 2.62 1 4.1 1Z"/><path d="m14 8-1.5 1.5"/><path d="M9.5 9.5 8 11"/><path d="M16 12h-2"/><path d="M10 14.5 9 16"/></svg>}
            {cat.icon === "Cake" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>}
            {cat.icon === "FlameKindling" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>}
            {cat.icon === "Flame" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>}
            {cat.icon === "CupSoda" && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12M15 3h-6M10 12h4M12 8v13M5 21h14"/></svg>}
            <span>{cat.name}</span>
          </button>
        ))}
      </nav>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard 
              key={recipe.id}
              recipe={recipe}
              isFlipped={!!flippedCards[recipe.id]}
              onToggleFlip={() => handleToggleFlip(recipe.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3 className="empty-title">No Recipes Found</h3>
          <p>We couldn't find any dishes within this category.</p>
        </div>
      )}
    </div>
  );
}
