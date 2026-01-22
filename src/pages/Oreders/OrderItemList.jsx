import React, { useState, useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

// Mock initial data
const INITIAL_ORDER_ITEMS = [
  {
    id: 1,
    orderNumber: "ORD001",
    itemName: "Caesar Salad",
    quantity: 2,
    price: "$8.99",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    orderNumber: "ORD001",
    itemName: "Grilled Chicken",
    quantity: 1,
    price: "$15.99",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    orderNumber: "ORD002",
    itemName: "Chocolate Cake",
    quantity: 3,
    price: "$5.99",
    createdAt: new Date().toISOString(),
  },
];

export default function OrderItemList() {
  const [orderItems, setOrderItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    orderNumber: "",
    itemName: "",
    quantity: "",
    price: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem("orderItems");
    if (savedItems) {
      try {
        setOrderItems(JSON.parse(savedItems));
      } catch (err) {
        console.error("Error parsing saved order items:", err);
        setOrderItems(INITIAL_ORDER_ITEMS);
        localStorage.setItem("orderItems", JSON.stringify(INITIAL_ORDER_ITEMS));
      }
    } else {
      setOrderItems(INITIAL_ORDER_ITEMS);
      localStorage.setItem("orderItems", JSON.stringify(INITIAL_ORDER_ITEMS));
    }
  }, []);

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ orderNumber: "", itemName: "", quantity: "", price: "" });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      orderNumber: item.orderNumber,
      itemName: item.itemName,
      quantity: item.quantity,
      price: item.price,
    });
    setShowModal(true);
  };

  const handleDelete = (item) => {
    if (
      confirm(`Delete item "${item.itemName}"? This action cannot be undone.`)
    ) {
      const updatedItems = orderItems.filter((oi) => oi.id !== item.id);
      setOrderItems(updatedItems);
      localStorage.setItem("orderItems", JSON.stringify(updatedItems));
      showSuccess(`Item "${item.itemName}" deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.orderNumber.trim() ||
      !formData.itemName.trim() ||
      !formData.quantity ||
      !formData.price.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    let updatedItems;
    if (editingId) {
      updatedItems = orderItems.map((oi) =>
        oi.id === editingId
          ? {
              ...oi,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : oi,
      );
      showSuccess("Item updated successfully");
    } else {
      updatedItems = [
        ...orderItems,
        {
          ...formData,
          id: Math.max(...orderItems.map((oi) => oi.id), 0) + 1,
          createdAt: new Date().toISOString(),
        },
      ];
      showSuccess("Item created successfully");
    }

    setOrderItems(updatedItems);
    localStorage.setItem("orderItems", JSON.stringify(updatedItems));
    setShowModal(false);
    setFormData({ orderNumber: "", itemName: "", quantity: "", price: "" });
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

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Order Item" : "Add New Order Item"}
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
            <label>Item Name *</label>
            <input
              type="text"
              value={formData.itemName}
              onChange={(e) =>
                setFormData({ ...formData, itemName: e.target.value })
              }
              placeholder="e.g., Caesar Salad"
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity *</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              placeholder="e.g., 2"
              required
            />
          </div>
          <div className="form-group">
            <label>Price *</label>
            <input
              type="text"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              placeholder="e.g., $8.99"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update Item" : "Add Item"}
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
