import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

// Mock data for tables
const INITIAL_TABLES = [
  {
    id: 1,
    tableNumber: "01",
    capacity: 4,
    status: "Available",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    tableNumber: "02",
    capacity: 4,
    status: "Occupied",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    tableNumber: "03",
    capacity: 6,
    status: "Available",
    createdAt: new Date().toISOString(),
  },
];

export default function TableDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(
    searchParams.get("edit") === "true",
  );
  const [formData, setFormData] = useState({
    tableNumber: "",
    capacity: "",
    status: "",
  });

  // Load table from localStorage on mount
  useEffect(() => {
    const isEditMode = searchParams.get("edit") === "true";
    const numId = parseInt(id);

    // Initialize localStorage with INITIAL_TABLES if empty
    let savedTables = localStorage.getItem("tables");
    if (!savedTables) {
      localStorage.setItem("tables", JSON.stringify(INITIAL_TABLES));
      savedTables = JSON.stringify(INITIAL_TABLES);
    }

    try {
      const tables = JSON.parse(savedTables);
      const found = tables.find((t) => t.id === numId);

      if (found) {
        // Existing table found
        setTable(found);
        setFormData({
          tableNumber: found.tableNumber,
          capacity: found.capacity,
          status: found.status,
        });
        if (isEditMode) {
          setIsEditing(true);
        }
      } else if (isEditMode) {
        // Edit mode for non-existent table - allow creation
        setTable({
          id: numId,
          tableNumber: "",
          capacity: "",
          status: "",
        });
        setFormData({
          tableNumber: "",
          capacity: "",
          status: "",
        });
        setIsEditing(true);
      }
    } catch (err) {
      console.error("Error loading table:", err);
    }
    setLoading(false);
  }, [id, searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.tableNumber.trim() ||
      !formData.capacity ||
      !formData.status.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    const savedTables = localStorage.getItem("tables");
    try {
      let tables = savedTables ? JSON.parse(savedTables) : [];

      // Check if table exists
      const existingIndex = tables.findIndex((t) => t.id === parseInt(id));

      if (existingIndex >= 0) {
        // Update existing table
        tables[existingIndex] = {
          ...tables[existingIndex],
          tableNumber: formData.tableNumber,
          capacity: parseInt(formData.capacity),
          status: formData.status,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // Add new table
        tables.push({
          id: parseInt(id),
          tableNumber: formData.tableNumber,
          capacity: parseInt(formData.capacity),
          status: formData.status,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      localStorage.setItem("tables", JSON.stringify(tables));
      setTable({
        ...table,
        tableNumber: formData.tableNumber,
        capacity: parseInt(formData.capacity),
        status: formData.status,
        updatedAt: new Date().toISOString(),
      });
      setIsEditing(false);
      alert("Table saved successfully!");
    } catch (err) {
      console.error("Error saving table:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!table) {
    return (
      <div style={{ padding: "20px" }}>
        <button
          onClick={() => navigate("/tables")}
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
          ← Back to Tables
        </button>
        <div style={{ textAlign: "center", color: "#999", padding: "40px" }}>
          <p>Table not found</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px" }}>
      <button
        onClick={() => navigate("/tables")}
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
        ← Back to Tables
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
          <h2 style={{ margin: 0 }}>Table Details (ID: {id})</h2>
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
                {table.id}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>
                Table Number
              </label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {table.tableNumber}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>
                Capacity
              </label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {table.capacity} seats
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Status</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {table.status}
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
                value={table.id}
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
                Table Number *
              </label>
              <input
                type="text"
                value={formData.tableNumber}
                onChange={(e) =>
                  setFormData({ ...formData, tableNumber: e.target.value })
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
                Capacity *
              </label>
              <input
                type="number"
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: e.target.value })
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
                Status *
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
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
              >
                <option value="">Select status</option>
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Reserved">Reserved</option>
              </select>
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
