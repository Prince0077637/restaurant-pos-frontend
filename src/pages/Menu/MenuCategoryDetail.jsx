import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

// Mock data for menu categories
const INITIAL_CATEGORIES = [
  {
    id: 1,
    name: "Appetizers",
    description: "Delicious starters",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Main Courses",
    description: "Main dishes",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Desserts",
    description: "Sweet treats",
    createdAt: new Date().toISOString(),
  },
];

export default function MenuCategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(
    searchParams.get("edit") === "true",
  );
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Load category from localStorage on mount
  useEffect(() => {
    const isEditMode = searchParams.get("edit") === "true";
    const numId = parseInt(id);

    // Initialize localStorage with INITIAL_CATEGORIES if empty
    let savedCategories = localStorage.getItem("menuCategories");
    if (!savedCategories) {
      localStorage.setItem(
        "menuCategories",
        JSON.stringify(INITIAL_CATEGORIES),
      );
      savedCategories = JSON.stringify(INITIAL_CATEGORIES);
    }

    try {
      const categories = JSON.parse(savedCategories);
      const found = categories.find((c) => c.id === numId);

      if (found) {
        // Existing category found
        setCategory(found);
        setFormData({
          name: found.name,
          description: found.description,
        });
        if (isEditMode) {
          setIsEditing(true);
        }
      } else if (isEditMode) {
        // Edit mode for non-existent category - allow creation
        setCategory({
          id: numId,
          name: "",
          description: "",
        });
        setFormData({
          name: "",
          description: "",
        });
        setIsEditing(true);
      }
    } catch (err) {
      console.error("Error loading category:", err);
    }
    setLoading(false);
  }, [id, searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please fill in the name");
      return;
    }

    const savedCategories = localStorage.getItem("menuCategories");
    try {
      let categories = savedCategories ? JSON.parse(savedCategories) : [];

      // Check if category exists
      const existingIndex = categories.findIndex((c) => c.id === parseInt(id));

      if (existingIndex >= 0) {
        // Update existing category
        categories[existingIndex] = {
          ...categories[existingIndex],
          ...formData,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // Add new category
        categories.push({
          id: parseInt(id),
          ...formData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      localStorage.setItem("menuCategories", JSON.stringify(categories));
      setCategory({
        ...category,
        ...formData,
        updatedAt: new Date().toISOString(),
      });
      setIsEditing(false);
      alert("Category saved successfully!");
    } catch (err) {
      console.error("Error saving category:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div style={{ padding: "20px" }}>
        <button
          onClick={() => navigate("/menu-categories")}
          style={{
            padding: "8px 16px",
            backgroundColor: "#667eea",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          ← Back to Categories
        </button>
        <div style={{ textAlign: "center", color: "#999", padding: "40px" }}>
          <p>Category not found</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px" }}>
      <button
        onClick={() => navigate("/menu-categories")}
        style={{
          padding: "8px 16px",
          backgroundColor: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back to Categories
      </button>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ margin: 0 }}>Category Details (ID: {id})</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            style={{
              padding: "8px 16px",
              backgroundColor: isEditing ? "#999" : "#667eea",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {isEditing ? "Cancel" : "Edit"}
          </button>
        </div>

        {!isEditing ? (
          <div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>ID</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {category.id}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Name</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {category.name}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>
                Description
              </label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {category.description}
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                ID (Read-only)
              </label>
              <input
                type="text"
                value={category.id}
                disabled
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  backgroundColor: "#f5f5f5",
                  color: "#999",
                  cursor: "not-allowed",
                }}
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Category Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  fontSize: "14px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  minHeight: "100px",
                }}
              />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="submit"
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#999",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
