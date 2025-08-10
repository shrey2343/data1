import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3000/stu2");
    setProducts(res.data);
    setFiltered(res.data);
  };

  const handleSubmit = async () => {
    const payload = {
      ...form,
      price: parseInt(form.price) || 0,
      quantity: parseInt(form.quantity) || 0,
    };

    if (editId) {
      await axios.put(`http://localhost:3000/stu2/${editId}`, payload);
      setEditId(null);
    } else {
      await axios.post("http://localhost:3000/stu2", payload);
    }

    setForm({ name: "", category: "", price: "", quantity: "" });
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
    });
    setEditId(product.id);
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:3000/stu2/${id}`);
    fetchProducts();
  };

  const handleSearch = () => {
    if (searchText.trim() === "") {
      setFiltered(products);
    } else {
      const lower = searchText.toLowerCase();
      const result = products.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower)
      );
      setFiltered(result);
    }
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sorted = [...filtered].sort((a, b) => {
      if (typeof a[key] === "string") {
        return direction === "asc"
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      } else {
        return direction === "asc" ? a[key] - b[key] : b[key] - a[key];
      }
    });

    setFiltered(sorted);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Products</h1>

      <div className="form-container">
        <h2>{editId ? "Edit Product" : "Add New Product"}</h2>

        <label>Name:</label>
        <input
          placeholder="Enter product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>Category:</label>
        <input
          placeholder="Enter product category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <label>Price:</label>
        <input
          type="number"
          placeholder="Enter price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <label>Quantity:</label>
        <input
          type="number"
          placeholder="Enter quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <button className="submit-btn" onClick={handleSubmit}>
          {editId ? "Update Product" : "Add Product"}
        </button>
      </div>

      <h2 className="table-heading">Product Inventory</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by name or category"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>Name </th>
            <th onClick={() => handleSort("category")}>Category </th>
            <th onClick={() => handleSort("price")}>Price </th>
            <th onClick={() => handleSort("quantity")}>Quantity </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(p)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteProduct(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
