import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { orderItemAPI } from "../../services/api";

export default function OrderItemList() {
  const [orderItems, setOrderItems] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load order items from API
  useEffect(() => {
    loadOrderItems();
  }, []);

  const loadOrderItems = async () => {
    try {
      const data = await orderItemAPI.getAll();
      setOrderItems(data);
    } catch (err) {
      console.error("Error loading order items:", err);
      setOrderItems([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/order-items/addedit");
  };

  const handleEdit = (item) => {
    navigate(`/order-items/addedit/${item.id}`);
  };

  const handleDelete = async (item) => {
    if (
      confirm(`Delete item "${item.itemName}"? This action cannot be undone.`)
    ) {
      try {
        await orderItemAPI.delete(item.id);
        await loadOrderItems();
        showSuccess(`Item "${item.itemName}" deleted successfully`);
      } catch (err) {
        alert("Error deleting item: " + err.message);
      }
    }
  };

  const columns = [
    { key: "orderNumber", label: "Order #" },
    { key: "itemName", label: "Item Name" },
    { key: "quantity", label: "Quantity" },
    { key: "price", label: "Price" },
  ];

  return (
    <div>
      <PageHeader title="Order Items" onAddClick={handleAddClick} />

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

      {orderItems.length === 0 ? (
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
          <p style={{ fontSize: "14px" }}>Click "Add Item" to create one</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={orderItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
