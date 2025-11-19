import React, { useState, useEffect } from "react";
import InventoryTable from "./components/InventoryTable";
import { formatCurrency, totalInventoryValue, exportItemsToCSV, sortItems } from "./utils";

export default function InventoryApp({ onLogout }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", qty: "", price: "" });
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const loadItems = async () => {
    const res = await fetch("http://localhost/inventory_api/get_items.php");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.qty || !form.price) return;

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("qty", form.qty);
    formData.append("price", form.price);

    if (editIndex !== null) {
      formData.append("id", items[editIndex].id);
      await fetch("http://localhost/inventory_api/update_item.php", {
        method: "POST",
        body: formData,
      });
      setEditIndex(null);
    } else {
      await fetch("http://localhost/inventory_api/add_item.php", {
        method: "POST",
        body: formData,
      });
    }

    setForm({ name: "", qty: "", price: "" });
    loadItems();
  };

  const handleEdit = (index) => {
    setForm(items[index]);
    setEditIndex(index);
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this item?");
  if (!confirmDelete) return;

  const formData = new FormData();
  formData.append("id", id);

  await fetch("http://localhost/inventory_api/delete_item.php", {
    method: "POST",
    body: formData,
  });

  loadItems();
};


  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const sortedItems = sortItems(filteredItems, sortKey, sortDir);

  const totalValue = totalInventoryValue(filteredItems);

  return (
    <div style={styles.container} className="app-card">
      {}
      <div style={styles.header}>
        <h1 style={styles.title}>Bakery Inventory Management</h1>
        <button style={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search item..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />

      {/* Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Item name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={form.qty}
          onChange={(e) => setForm({ ...form, qty: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 16 }}>
          <strong>Total items:</strong> {filteredItems.length}
          {'  '}<strong>Total value:</strong> {formatCurrency(totalValue)}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label style={{ fontSize: 14 }}>Sort:</label>
          <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} style={styles.input}>
            <option value="name">Name</option>
            <option value="qty">Quantity</option>
            <option value="price">Price</option>
          </select>
          <select value={sortDir} onChange={(e) => setSortDir(e.target.value)} style={styles.input}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
          <button style={{ ...styles.button, backgroundColor: '#1976D2' }} onClick={() => exportItemsToCSV(filteredItems)}>
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <InventoryTable
        items={sortedItems}
        onEdit={handleEdit}
        onDelete={(index) => handleDelete(items[index].id)}
      />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0px 0px 15px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
  title: {
    color: "#333",
  },
  searchInput: {
    padding: "10px",
    width: "100%",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  form: {
    display: "flex",
    marginBottom: "20px",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    flex: "1",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
