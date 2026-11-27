import React from "react";

function ProductCard({ name, price, category, description, onDelete }) {
  return (
    <div className="card">
      {category && <span className="card-badge">{category}</span>}
      <h3>{name}</h3>
      <p className="card-price">Price: ${Number(price).toFixed(2)}</p>
      {description && <p className="card-desc">{description}</p>}
      {onDelete && (
        <button className="delete-btn" onClick={onDelete} type="button">
          Delete
        </button>
      )}
    </div>
  );
}

export default ProductCard;
