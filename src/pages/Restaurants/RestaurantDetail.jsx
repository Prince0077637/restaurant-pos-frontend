import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

// Mock data for restaurants
const INITIAL_RESTAURANTS = [
  {
    id: 1,
    name: "Main Branch",
    location: "Downtown",
    phone: "555-1234",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "North Branch",
    location: "North Side",
    phone: "555-5678",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "South Center",
    location: "South Area",
    phone: "555-9999",
    createdAt: new Date().toISOString(),
  },
];

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(
    searchParams.get("edit") === "true",
  );
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    phone: "",
  });

  // Load restaurant from localStorage on mount
  useEffect(() => {
    const isEditMode = searchParams.get("edit") === "true";
    const numId = parseInt(id);

    // Initialize localStorage with INITIAL_RESTAURANTS if empty
    let savedRestaurants = localStorage.getItem("restaurants");
    if (!savedRestaurants) {
      localStorage.setItem("restaurants", JSON.stringify(INITIAL_RESTAURANTS));
      savedRestaurants = JSON.stringify(INITIAL_RESTAURANTS);
    }

    try {
      const restaurants = JSON.parse(savedRestaurants);
      const found = restaurants.find((r) => r.id === numId);

      if (found) {
        // Existing restaurant found
        setRestaurant(found);
        setFormData({
          name: found.name,
          location: found.location,
          phone: found.phone,
        });
        if (isEditMode) {
          setIsEditing(true);
        }
      } else if (isEditMode) {
        // Edit mode for non-existent restaurant - allow creation
        setRestaurant({
          id: numId,
          name: "",
          location: "",
          phone: "",
        });
        setFormData({
          name: "",
          location: "",
          phone: "",
        });
        setIsEditing(true);
      }
      // If not in edit mode and not found, show "not found"
    } catch (err) {
      console.error("Error loading restaurant:", err);
    }
    setLoading(false);
  }, [id, searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.phone.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    const savedRestaurants = localStorage.getItem("restaurants");
    try {
      let restaurants = savedRestaurants ? JSON.parse(savedRestaurants) : [];

      // Check if restaurant exists
      const existingIndex = restaurants.findIndex((r) => r.id === parseInt(id));

      if (existingIndex >= 0) {
        // Update existing restaurant
        restaurants[existingIndex] = {
          ...restaurants[existingIndex],
          ...formData,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // Add new restaurant
        restaurants.push({
          id: parseInt(id),
          ...formData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      localStorage.setItem("restaurants", JSON.stringify(restaurants));
      setRestaurant({
        ...restaurant,
        ...formData,
        updatedAt: new Date().toISOString(),
      });
      setIsEditing(false);
      alert("Restaurant saved successfully!");
    } catch (err) {
      console.error("Error saving restaurant:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div style={{ padding: "20px" }}>
        <button
          onClick={() => navigate("/restaurants")}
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
          ← Back to Restaurants
        </button>
        <div style={{ textAlign: "center", color: "#999", padding: "40px" }}>
          <p>Restaurant not found</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px" }}>
      <button
        onClick={() => navigate("/restaurants")}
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
        ← Back to Restaurants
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
          <h2 style={{ margin: 0 }}>Restaurant Details (ID: {id})</h2>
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
                {restaurant.id}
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
                {restaurant.name}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>
                Location
              </label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {restaurant.location}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Phone</label>
              <p
                style={{
                  margin: "5px 0 0 0",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {restaurant.phone}
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#666", fontSize: "12px" }}>Created</label>
              <p style={{ margin: "5px 0 0 0", fontSize: "14px" }}>
                {new Date(restaurant.createdAt).toLocaleString()}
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
                value={restaurant.id}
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
                Restaurant Name *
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
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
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
                Phone *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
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
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: "10px",
                  backgroundColor: "#667eea",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
