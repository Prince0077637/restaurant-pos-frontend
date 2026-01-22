import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { menuCategoryAPI } from "../../services/api";

export default function MenuCategoryList() {
  const [categories, setCategories] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load categories from API
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await menuCategoryAPI.getAll();
      setCategories(data);
    } catch (err) {
      console.error("Error loading categories:", err);
      setCategories([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/menu-categories/addedit");
  };

  const handleEdit = (category) => {
    navigate(`/menu-categories/addedit/${category.id}`);
  };

  const handleDelete = async (category) => {
    if (confirm(`Delete "${category.name}"? This action cannot be undone.`)) {
      try {
        await menuCategoryAPI.delete(category.id);
        await loadCategories();
        showSuccess(`Category "${category.name}" deleted successfully`);
      } catch (err) {
        alert("Error deleting category: " + err.message);
      }
    }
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
    </div>
  );
}
