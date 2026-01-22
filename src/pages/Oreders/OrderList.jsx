import React, { useState, useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

// Mock initial data
const INITIAL_ORDERS = [
  {
    id: 1,
    orderNumber: "ORD001",
    table: "01",
    total: "$45.99",
    status: "Completed",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    orderNumber: "ORD002",
    table: "03",
    total: "$32.50",
    status: "Pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    orderNumber: "ORD003",
    table: "02",
    total: "$58.75",
    status: "In Progress",
    createdAt: new Date().toISOString(),
  },
];

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    orderNumber: "",
    table: "",
    total: "",
    status: "Pending",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (err) {
        console.error("Error parsing saved orders:", err);
        setOrders(INITIAL_ORDERS);
        localStorage.setItem("orders", JSON.stringify(INITIAL_ORDERS));
      }
    } else {
      setOrders(INITIAL_ORDERS);
      localStorage.setItem("orders", JSON.stringify(INITIAL_ORDERS));
    }
  }, []);

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ orderNumber: "", table: "", total: "", status: "Pending" });
    setShowModal(true);
  };

  const handleEdit = (order) => {
    setEditingId(order.id);
    setFormData({
      orderNumber: order.orderNumber,
      table: order.table,
      total: order.total,
      status: order.status,
    });
    setShowModal(true);
  };

  const handleDelete = (order) => {
    if (
      confirm(`Delete "${order.orderNumber}"? This action cannot be undone.`)
    ) {
      const updatedOrders = orders.filter((o) => o.id !== order.id);
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
      showSuccess(`Order "${order.orderNumber}" deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.orderNumber.trim() ||
      !formData.table.trim() ||
      !formData.total.trim() ||
      !formData.status.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    let updatedOrders;
    if (editingId) {
      updatedOrders = orders.map((o) =>
        o.id === editingId
          ? {
              ...o,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : o,
      );
      showSuccess("Order updated successfully");
    } else {
      updatedOrders = [
        ...orders,
        {
          ...formData,
          id: Math.max(...orders.map((o) => o.id), 0) + 1,
          createdAt: new Date().toISOString(),
        },
      ];
      showSuccess("Order created successfully");
    }

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setShowModal(false);
    setFormData({ orderNumber: "", table: "", total: "", status: "Pending" });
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

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Order" : "Add New Order"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Order Number *</label>
            <input
              type="text"
              value={formData.orderNumber}
              onChange={(e) =>
                setFormData({ ...formData, orderNumber: e.target.value })
              }
              placeholder="e.g., ORD001"
              required
            />
          </div>
          <div className="form-group">
            <label>Table *</label>
            <input
              type="text"
              value={formData.table}
              onChange={(e) =>
                setFormData({ ...formData, table: e.target.value })
              }
              placeholder="e.g., 01"
              required
            />
          </div>
          <div className="form-group">
            <label>Total *</label>
            <input
              type="text"
              value={formData.total}
              onChange={(e) =>
                setFormData({ ...formData, total: e.target.value })
              }
              placeholder="e.g., $45.99"
              required
            />
          </div>
          <div className="form-group">
            <label>Status *</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              required
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update Order" : "Add Order"}
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      <style>{`
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label {
          display: block;
          margin-bottom: 5px;
          color: #333;
          font-weight: 500;
          font-size: 14px;
        }
        .form-group input,
        .form-group select {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          font-family: inherit;
        }
        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }
        .btn-submit,
        .btn-cancel {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .btn-submit {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }
        .btn-cancel {
          background: #e0e0e0;
          color: #333;
        }
        .btn-cancel:hover {
          background: #d0d0d0;
        }
      `}</style>
    </div>
  );
}
