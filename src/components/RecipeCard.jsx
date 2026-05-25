import React from 'react';
import Icon from './Icon';

// ==========================================
// 1. ส่วนแสดงหน้าปกการ์ดอาหาร (Card Front)
// ==========================================
function RecipeCardFront({ recipe }) {
  return (
    <div className="recipe-card-front">
      <div className="card-image-wrapper">
        <img src={recipe.image} alt={recipe.name} className="card-image" />
        <div className="tag-badge">{recipe.tag}</div>
        
        <div className="flip-hint-badge">
          <Icon name="rotate-cw" size={12} /> Click to Open
        </div>
        
        <div className="card-overlay">
          <h3 className="card-title">{recipe.name}</h3>
          <div className="card-meta">
            <span>
              <Icon name="clock" size={13} /> {recipe.totalTime} mins
            </span>
            <span className="separator"></span>
            <span>
              <Icon name="users" size={13} /> {recipe.servings} servings
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. ส่วนแสดงรายละเอียดสูตรอาหาร (Card Back)
// ==========================================
function RecipeCardBack({ recipe, onFlipBack }) {
  return (
    <div className="recipe-card-back">
      {/* แถบหัวข้อแดงแสดงชื่อสูตรอาหาร */}
      <div className="recipe-banner">
        <h3 className="banner-title">{recipe.name}</h3>
        <div className="banner-subtitle">
          Prep Time: {recipe.prepTime} Mins | Cooking Time: {recipe.cookTime} Mins | Servings: {recipe.servings}
        </div>

        <div className="stopwatch-badge">
          <Icon name="timer" size={12} className="stopwatch-icon-sub" />
          <span className="stopwatch-time">{recipe.totalTime}</span>
          <span className="stopwatch-label">Mins</span>
        </div>
      </div>

      {/* รายละเอียดวัตถุดิบและวิธีทำ */}
      <div className="recipe-content">
        {/* ฝั่งซ้าย: วัตถุดิบและสินค้าแนะนำ */}
        <div className="recipe-col-left">
          <div className="recipe-section" style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "10px" }}>
            <h4 className="section-header">Products Used</h4>
            <div className="brand-product-list">
              {recipe.productsUsed.map((p, index) => (
                <div className="brand-product-item" key={index}>
                  <div className="product-thumb-container">
                    <img src={p.image} alt={p.name} className="product-thumb" />
                  </div>
                  <span className="product-name-txt">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="recipe-section" style={{ flex: 1 }}>
            <h4 className="section-header">Ingredients</h4>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ing, index) => (
                <li key={index}>{ing}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ฝั่งขวา: แสดงวิธีทำทีละขั้นตอน */}
        <div className="recipe-col-right recipe-section">
          <h4 className="section-header">Directions</h4>
          <ol className="directions-list">
            {recipe.directions.map((step, index) => (
              <li key={index}>
                <strong>Step {index + 1}:</strong> {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ส่วนท้ายแสดงปุ่มควบคุมเพื่อพลิกกลับด้านหน้า */}
      <div className="recipe-footer">
        <button 
          className="footer-btn" 
          onClick={(e) => {
            e.stopPropagation();
            onFlipBack();
          }}
        >
          <Icon name="rotate-ccw" size={12} /> Flip to Cover
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 3. คอมโพเนนต์หลักที่ส่งออก (Main Export)
// ==========================================
export default function RecipeCard({ recipe, isFlipped, onToggleFlip }) {
  return (
    <div className={`recipe-card-wrapper ${isFlipped ? "flipped" : ""}`} onClick={onToggleFlip}>
      <div className="recipe-card-inner">
        <RecipeCardFront recipe={recipe} />
        <RecipeCardBack recipe={recipe} onFlipBack={onToggleFlip} />
      </div>
    </div>
  );
}
