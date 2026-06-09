import { useEffect, useState } from "react";

function ProductList({
  setEditingProduct,
  refresh,
}) {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch(
        "http://localhost:8000/getProduct"
      );

      const data = await res.json();

      if (data.isSuccess) {
        setProducts(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [refresh]);

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:8000/deleteProduct/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.isSuccess) {
        setProducts(
          products.filter(
            (item) => item._id !== id
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="product-section">
      <h2>Products</h2>

      {products.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <p>{item.description}</p>

          <button
            onClick={() =>
              setEditingProduct(item)
            }
          >
            Edit
          </button>

          <button
            onClick={() =>
              deleteProduct(item._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;