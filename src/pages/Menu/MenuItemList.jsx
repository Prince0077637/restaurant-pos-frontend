import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { menuItemAPI } from "../../services/api";

export default function MenuItemList() {
  const [items, setItems] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load items from API
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await menuItemAPI.getAll();
      setItems(data);
    } catch (err) {
      console.error("Error loading items:", err);
      setItems([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/menu-items/addedit");
  };

  const handleEdit = (item) => {
    navigate(`/menu-items/addedit/${item.id}`);
  };

  const handleDelete = async (item) => {
    if (confirm(`Delete "${item.name}"? This action cannot be undone.`)) {
      try {
        await menuItemAPI.delete(item.id);
        await loadItems();
        showSuccess(`Item "${item.name}" deleted successfully`);
      } catch (err) {
        alert("Error deleting item: " + err.message);
      }
    }
  };

  const columns = [
    { key: "name", label: "Item Name" },
    { key: "category", label: "Category" },
    { key: "price", label: "Price" },
  ];

  return (
    <div>
      <PageHeader title="Menu Items" onAddClick={handleAddClick} />

      {successMessage && (
        <div
          style={{
            marginBottom: "20px",
            padding: "12px 16px",
            backgroundColor: "#d4edda",
            border: "1px solid #c3e6cb",
            borderRadius: "4px",
            color: "#155724",
            fontWeight: "500",
          }}
        >
          ✓ {successMessage}
        </div>
      )}

      {items.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
            color: "#999",
            backgroundColor: "#f9f9f9",
            borderRadius: "4px",
            border: "1px solid #e0e0e0",
          }}
        >
          <p style={{ fontSize: "16px", marginBottom: "10px" }}>
            No items found
          </p>
          <p style={{ fontSize: "14px" }}>
            Click "Add Menu Item" to create one
          </p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={items}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
