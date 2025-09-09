import React, { useState, useEffect } from "react";
import "../styles/CardForm.css";

const ProductCardForm = ({ addProduct, updateProduct, editingProduct, cancelEdit }) => {
  const [product, setProduct] = useState({
    id: null,
    title: "",
    author: "",
    category: "",
    price: "",
    quantity: ""
  });

  useEffect(() => {
    if (editingProduct) setProduct(editingProduct);
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editingProduct ? updateProduct(product) : addProduct(product);
    if (!editingProduct) setProduct({ id: null, title: "", author: "", category: "", price: "", quantity: "" });
  };

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Book Title" value={product.title} onChange={handleChange} required />
      <input name="author" placeholder="Author" value={product.author} onChange={handleChange} required />
      <input name="category" placeholder="Category" value={product.category} onChange={handleChange} required />
      <input name="price" type="number" placeholder="Price" value={product.price} onChange={handleChange} required />
      <input name="quantity" type="number" placeholder="Quantity" value={product.quantity} onChange={handleChange} required />
      <div className="form-buttons">
        <button type="submit" className="btn-add">{editingProduct ? "Update" : "Add"}</button>
        {editingProduct && <button type="button" className="btn-cancel" onClick={cancelEdit}>Cancel</button>}
      </div>
    </form>
  );
};

export default ProductCardForm;
