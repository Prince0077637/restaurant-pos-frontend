import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { restaurantAPI } from "../../services/api";

// Mock data for restaurants
const INITIAL_RESTAURANTS = [
  {
    id: 1,
    name: "Main Branch",
    location: "Downtown",
    phone: "555-1234",
    createdAt: new Date().toISOString(),
  },
];

export default function RestaurantList() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load data from localStorage on mount
  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    const data = await restaurantAPI.getAll();
    setRestaurants(data);
  };

  // Show success message for 3 seconds
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/restaurants/addedit");
  };

  const handleEdit = (restaurant) => {
    navigate(`/restaurants/addedit/${restaurant.id}`);
  };

  const handleDelete = (restaurant) => {
    if (confirm(`Delete "${restaurant.name}"? This action cannot be undone.`)) {
      restaurantAPI.delete(restaurant.id).then(() => {
        const updatedRestaurants = restaurants.filter(
          (r) => r.id !== restaurant.id,
        );
        setRestaurants(updatedRestaurants);
        showSuccess(`Restaurant "${restaurant.name}" deleted successfully`);
      });
    }
  };

  const columns = [
    { key: "name", label: "Restaurant Name" },
    { key: "location", label: "Location" },
    { key: "phone", label: "Phone" },
  ];

  return (
    <div>
      <PageHeader title="Restaurants" onAddClick={handleAddClick} />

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

      {restaurants.length === 0 ? (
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
            No restaurants found
          </p>
          <p style={{ fontSize: "14px" }}>
            Click "Add Restaurant" to create one
          </p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={restaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
