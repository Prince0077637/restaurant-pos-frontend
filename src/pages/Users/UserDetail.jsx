import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

// Mock data for users
const INITIAL_USERS = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Manager",
    createdAt: new Date().toISOString(),
  },
];

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(
    searchParams.get("edit") === "true",
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  // Load user from localStorage on mount
  useEffect(() => {
    const isEditMode = searchParams.get("edit") === "true";
    const numId = parseInt(id);

    // Initialize localStorage with INITIAL_USERS if empty
    let savedUsers = localStorage.getItem("users");
    if (!savedUsers) {
      localStorage.setItem("users", JSON.stringify(INITIAL_USERS));
      savedUsers = JSON.stringify(INITIAL_USERS);
    }

    try {
      const users = JSON.parse(savedUsers);
      const found = users.find((u) => u.id === numId);

      if (found) {
        // Existing user found
        setUser(found);
        setFormData({
          name: found.name,
          email: found.email,
          role: found.role,
        });
        if (isEditMode) {
          setIsEditing(true);
        }
      } else if (isEditMode) {
        // Edit mode for non-existent user - allow creation
        setUser({
          id: numId,
          name: "",
          email: "",
          role: "",
        });
        setFormData({
          name: "",
          email: "",
          role: "",
        });
        setIsEditing(true);
      }
    } catch (err) {
      console.error("Error loading user:", err);
    }
    setLoading(false);
  }, [id, searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.role.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    const savedUsers = localStorage.getItem("users");
    try {
      let users = savedUsers ? JSON.parse(savedUsers) : [];

      // Check if user exists
      const existingIndex = users.findIndex((u) => u.id === parseInt(id));

      if (existingIndex >= 0) {
        // Update existing user
        users[existingIndex] = {
          ...users[existingIndex],
          ...formData,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // Add new user
        users.push({
          id: parseInt(id),
          ...formData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      localStorage.setItem("users", JSON.stringify(users));
      setUser({
        ...user,
        ...formData,
        updatedAt: new Date().toISOString(),
      });
      setIsEditing(false);
      alert("User saved successfully!");
    } catch (err) {
      console.error("Error saving user:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        <button
          onClick={() => navigate("/users")}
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
          ← Back to Users
        </button>
        <div style={{ textAlign: "center", color: "#999", padding: "40px" }}>
          <p>User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px" }}>
      <button
        onClick={() => navigate("/users")}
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
        ← Back to Users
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
          <h2 style={{ margin: 0 }}>User Details (ID: {id})</h2>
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
                {user.id}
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
                {user.name}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Email</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {user.email}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Role</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {user.role}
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
                value={user.id}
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
                Name *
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
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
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
                Role *
              </label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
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
                <option value="">Select a role</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Staff">Staff</option>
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
