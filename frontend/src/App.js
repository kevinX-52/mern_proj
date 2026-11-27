import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(`Could not load products: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.price === "") return;

    try {
      setError("");
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          price: Number(form.price),
          category: form.category.trim() || "General",
          description: form.description.trim(),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || `HTTP ${res.status}`);
      }
      const created = await res.json();
      setProducts((prev) => [created, ...prev]);
      setForm({ name: "", price: "", category: "", description: "" });
    } catch (err) {
      setError(`Could not add product: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setProducts((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(`Could not delete product: ${err.message}`);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Products Store</h1>
        <p>MERN Stack Internship — Task 1 (React + Express + MongoDB)</p>
      </header>

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="Price *"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category (optional)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">Add Product</button>
      </form>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <p className="status">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="status">No products found. Add one above or run the backend seed script.</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              name={product.name}
              price={product.price}
              category={product.category}
              description={product.description}
              onDelete={() => handleDelete(product._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
