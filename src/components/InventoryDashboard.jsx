import React from "react";
import ProductCards from "./ProductCards";
import ProductStockChart from "./ProductStockChart";

const InventoryDashboard = ({ products, editProduct, deleteProduct }) => {
  return (
    <div className="dashboard-container">
      <ProductCards products={products} editProduct={editProduct} deleteProduct={deleteProduct} />
      <ProductStockChart products={products} />
    </div>
  );
};

export default InventoryDashboard;
