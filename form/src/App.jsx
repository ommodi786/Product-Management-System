import "./App.css";
import { useState } from "react";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

function App() {
  const [editingProduct, setEditingProduct] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const reloadProducts = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <h1>Product Management System</h1>

      <ProductForm
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
        reloadProducts={reloadProducts}
      />

      <ProductList
        setEditingProduct={setEditingProduct}
        refresh={refresh}
      />
      
    </div>
  );
}

export default App;