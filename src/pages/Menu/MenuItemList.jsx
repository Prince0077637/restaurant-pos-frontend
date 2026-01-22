import React, { useState, useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

// Mock initial data
const INITIAL_ITEMS = [
  {
    id: 1,
    name: "Caesar Salad",
    category: "Appetizers",
    price: "$8.99",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Grilled Chicken",
    category: "Main Courses",
    price: "$15.99",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Chocolate Cake",
    category: "Desserts",
    price: "$5.99",
    createdAt: new Date().toISOString(),
  },
];

export default function MenuItemList() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem("menuItems");
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (err) {
        console.error("Error parsing saved items:", err);
        setItems(INITIAL_ITEMS);
        localStorage.setItem("menuItems", JSON.stringify(INITIAL_ITEMS));
      }
    } else {
      setItems(INITIAL_ITEMS);
      localStorage.setItem("menuItems", JSON.stringify(INITIAL_ITEMS));
    }
  }, []);

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: "", category: "", price: "" });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
    });
    setShowModal(true);
  };

  const handleDelete = (item) => {
    if (confirm(`Delete "${item.name}"? This action cannot be undone.`)) {
      const updatedItems = items.filter((i) => i.id !== item.id);
      setItems(updatedItems);
      localStorage.setItem("menuItems", JSON.stringify(updatedItems));
      showSuccess(`Item "${item.name}" deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !formData.price.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    let updatedItems;
    if (editingId) {
      updatedItems = items.map((i) =>
        i.id === editingId
          ? {
              ...i,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : i,
      );
      showSuccess("Item updated successfully");
    } else {
      updatedItems = [
        ...items,
        {
          ...formData,
          id: Math.max(...items.map((i) => i.id), 0) + 1,
          createdAt: new Date().toISOString(),
        },
      ];
      showSuccess("Item created successfully");
    }

    setItems(updatedItems);
    localStorage.setItem("menuItems", JSON.stringify(updatedItems));
    setShowModal(false);
    setFormData({ name: "", category: "", price: "" });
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

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Menu Item" : "Add New Menu Item"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Caesar Salad"
              required
            />
          </div>
          <div className="form-group">
            <label>Category *</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              required
            >
              <option value="">Select Category</option>
              <option value="Appetizers">Appetizers</option>
              <option value="Main Courses">Main Courses</option>
              <option value="Desserts">Desserts</option>
              <option value="Beverages">Beverages</option>
            </select>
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
