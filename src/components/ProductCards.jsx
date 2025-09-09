import React from "react";
import "../styles/CardList.css";
import { FaEdit, FaTrash } from "react-icons/fa";

const ProductCards = ({ products, editProduct, deleteProduct }) => {
  if (products.length === 0) return <p className="no-products">No books available 😔</p>;

  return (
    <div className="cards-container">
      {products.map(p => (
        <div key={p.id} className="product-card">
          <h3>{p.title}</h3>
          <p>Author: {p.author}</p>
          <p>Category: {p.category}</p>
          <p>Price: LSL {p.price}</p>
          <p>Quantity: {p.quantity}</p>
          <div className="card-actions">
            <FaEdit className="icon edit" onClick={() => editProduct(p)} />
            <FaTrash className="icon delete" onClick={() => deleteProduct(p.id)} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCards;
