import React, { useState, useEffect } from "react";
import InventoryDashboard from "./components/InventoryDashboard";
import ProductCardForm from "./components/ProductCardForm";
import { getProducts, saveProducts } from "./utils/localStorage";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false); // toggle form visibility

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    setShowForm(false); // hide form after adding
  };

  const updateProduct = (updatedProduct) => {
    const updatedProducts = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    setEditingProduct(null);
    setShowForm(false);
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1>📚 My Bookstore Inventory</h1>
        <button className="btn-toggle-form" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "Add Product"}
        </button>
      </nav>

      {showForm && (
        <ProductCardForm
          addProduct={addProduct}
          updateProduct={updateProduct}
          editingProduct={editingProduct}
          cancelEdit={cancelEdit}
        />
      )}

      <InventoryDashboard
        products={products}
        editProduct={editProduct}
        deleteProduct={deleteProduct}
      />
    </div>
  );
}

export default App;
