import { useState, useEffect } from "react";

function ProductForm({
  editingProduct,
  setEditingProduct,
  reloadProducts,
}) {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setProduct({
        name: editingProduct.name,
        price: editingProduct.price,
        description: editingProduct.description,
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setProduct({
      name: "",
      price: "",
      description: "",
    });

    setEditingProduct(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEdit = editingProduct !== null;

      const url = isEdit
        ? `http://localhost:8000/updateProduct/${editingProduct._id}`
        : "http://localhost:8000/PostProduct";

      const response = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...product,
          price: Number(product.price),
        }),
      });

      const data = await response.json();

      if (data.isSuccess) {
        setMessage(
          isEdit
            ? "Product Updated Successfully"
            : "Product Added Successfully"
        );

        resetForm();
        reloadProducts();
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong");
    }
  };

  return (
    <section className="form-container">
      <h2>
        {editingProduct
          ? "Update Product"
          : "Add Product"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingProduct
            ? "Update Product"
            : "Save Product"}
        </button>

        {editingProduct && (
          <button
            type="button"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}

export default ProductForm;