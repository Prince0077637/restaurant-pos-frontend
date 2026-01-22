import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { orderAPI } from "../../services/api";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load orders from API
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await orderAPI.getAll();
      setOrders(data);
    } catch (err) {
      console.error("Error loading orders:", err);
      setOrders([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/orders/addedit");
  };

  const handleEdit = (order) => {
    navigate(`/orders/addedit/${order.id}`);
  };

  const handleDelete = async (order) => {
    if (
      confirm(`Delete "${order.orderNumber}"? This action cannot be undone.`)
    ) {
      try {
        await orderAPI.delete(order.id);
        await loadOrders();
        showSuccess(`Order "${order.orderNumber}" deleted successfully`);
      } catch (err) {
        alert("Error deleting order: " + err.message);
      }
    }
  };

  const columns = [
    { key: "orderNumber", label: "Order #" },
    { key: "table", label: "Table" },
    { key: "total", label: "Total" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <PageHeader title="Orders" onAddClick={handleAddClick} />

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

      {orders.length === 0 ? (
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
            No orders found
          </p>
          <p style={{ fontSize: "14px" }}>Click "Add Order" to create one</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={orders}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
