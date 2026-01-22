import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { kitchenOrderAPI } from "../../services/api";

export default function KitchenOrderList() {
  const [kitchenOrders, setKitchenOrders] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load kitchen orders from API
  useEffect(() => {
    loadKitchenOrders();
  }, []);

  const loadKitchenOrders = async () => {
    try {
      const data = await kitchenOrderAPI.getAll();
      setKitchenOrders(data);
    } catch (err) {
      console.error("Error loading kitchen orders:", err);
      setKitchenOrders([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/kitchen-orders/addedit");
  };

  const handleEdit = (order) => {
    navigate(`/kitchen-orders/addedit/${order.id}`);
  };

  const handleDelete = async (order) => {
    if (confirm(`Delete Kitchen Order ${order.orderNumber}?`)) {
      try {
        await kitchenOrderAPI.delete(order.id);
        await loadKitchenOrders();
        showSuccess(`Kitchen Order ${order.orderNumber} deleted successfully`);
      } catch (err) {
        alert("Error deleting kitchen order: " + err.message);
      }
    }
  };

  const columns = [
    { key: "orderNumber", label: "Order #" },
    { key: "items", label: "Items" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <PageHeader title="Kitchen Orders" onAddClick={handleAddClick} />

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

      {kitchenOrders.length === 0 ? (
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
            No kitchen orders found
          </p>
          <p style={{ fontSize: "14px" }}>
            Click "Add Kitchen Order" to create one
          </p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={kitchenOrders}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
