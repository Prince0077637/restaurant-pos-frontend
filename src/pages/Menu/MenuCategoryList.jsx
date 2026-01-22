import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

// Mock initial data
const INITIAL_CATEGORIES = [
  {
    id: 1,
    name: "Appetizers",
    description: "Starters and sides",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Main Courses",
    description: "Entrees",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Desserts",
    description: "Sweet treats",
    createdAt: new Date().toISOString(),
  },
];

export default function MenuCategoryList() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCategories = localStorage.getItem("menuCategories");
    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories));
      } catch (err) {
        console.error("Error parsing saved categories:", err);
        setCategories(INITIAL_CATEGORIES);
        localStorage.setItem(
          "menuCategories",
          JSON.stringify(INITIAL_CATEGORIES),
        );
      }
    } else {
      setCategories(INITIAL_CATEGORIES);
      localStorage.setItem(
        "menuCategories",
        JSON.stringify(INITIAL_CATEGORIES),
      );
    }
  }, []);

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
    setShowModal(true);
  };

  const handleEdit = (category) => {
    navigate(`/menu-categories/${category.id}?edit=true`);
  };

  const handleDelete = (category) => {
    if (confirm(`Delete "${category.name}"? This action cannot be undone.`)) {
      const updatedCategories = categories.filter((c) => c.id !== category.id);
      setCategories(updatedCategories);
      localStorage.setItem("menuCategories", JSON.stringify(updatedCategories));
      showSuccess(`Category "${category.name}" deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    let updatedCategories;
    if (editingId) {
      updatedCategories = categories.map((c) =>
        c.id === editingId
          ? {
              ...c,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : c,
      );
      showSuccess("Category updated successfully");
    } else {
      updatedCategories = [
        ...categories,
        {
          ...formData,
          id: Math.max(...categories.map((c) => c.id), 0) + 1,
          createdAt: new Date().toISOString(),
        },
      ];
      showSuccess("Category created successfully");
    }

    setCategories(updatedCategories);
    localStorage.setItem("menuCategories", JSON.stringify(updatedCategories));
    setShowModal(false);
    setFormData({ name: "", description: "" });
  };

  const columns = [
    { key: "name", label: "Category Name" },
    { key: "description", label: "Description" },
  ];

  return (
    <div>
      <PageHeader title="Menu Categories" onAddClick={handleAddClick} />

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

      {categories.length === 0 ? (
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
            No categories found
          </p>
          <p style={{ fontSize: "14px" }}>Click "Add Category" to create one</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Category" : "Add New Category"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Category Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Appetizers"
              required
            />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="e.g., Starters and sides"
              rows="3"
              required
            ></textarea>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update Category" : "Add Category"}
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
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          font-family: inherit;
        }
        .form-group input:focus,
        .form-group textarea:focus,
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
