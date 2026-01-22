import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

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
    name: "East Side Branch",
    location: "East Side",
    phone: "555-9999",
    createdAt: new Date().toISOString(),
  },
];

export default function RestaurantList() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    phone: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedRestaurants = localStorage.getItem("restaurants");
    if (savedRestaurants) {
      try {
        setRestaurants(JSON.parse(savedRestaurants));
      } catch (err) {
        console.error("Error parsing saved restaurants:", err);
        setRestaurants(INITIAL_RESTAURANTS);
        localStorage.setItem(
          "restaurants",
          JSON.stringify(INITIAL_RESTAURANTS),
        );
      }
    } else {
      setRestaurants(INITIAL_RESTAURANTS);
      localStorage.setItem("restaurants", JSON.stringify(INITIAL_RESTAURANTS));
    }
  }, []);

  // Show success message for 3 seconds
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: "", location: "", phone: "" });
    setShowModal(true);
  };

  const handleEdit = (restaurant) => {
    // Navigate to detail page with edit mode
    navigate(`/restaurants/${restaurant.id}?edit=true`);
  };

  const handleDelete = (restaurant) => {
    if (confirm(`Delete "${restaurant.name}"? This action cannot be undone.`)) {
      const updatedRestaurants = restaurants.filter(
        (r) => r.id !== restaurant.id,
      );
      setRestaurants(updatedRestaurants);
      localStorage.setItem("restaurants", JSON.stringify(updatedRestaurants));
      showSuccess(`Restaurant "${restaurant.name}" deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.phone.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    let updatedRestaurants;

    if (editingId) {
      // UPDATE
      updatedRestaurants = restaurants.map((r) =>
        r.id === editingId
          ? {
              ...r,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : r,
      );
      showSuccess("Restaurant updated successfully");
    } else {
      // CREATE
      const newRestaurant = {
        id: Math.max(...restaurants.map((r) => r.id), 0) + 1,
        ...formData,
        createdAt: new Date().toISOString(),
      };
      updatedRestaurants = [...restaurants, newRestaurant];
      showSuccess("Restaurant created successfully");
    }

    setRestaurants(updatedRestaurants);
    localStorage.setItem("restaurants", JSON.stringify(updatedRestaurants));
    setShowModal(false);
    setFormData({ name: "", location: "", phone: "" });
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
            animation: "slideIn 0.3s ease",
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

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Restaurant" : "Add New Restaurant"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Restaurant Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Main Branch"
              required
            />
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              placeholder="e.g., Downtown"
              required
            />
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="e.g., 555-1234"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update Restaurant" : "Add Restaurant"}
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
          box-sizing: border-box;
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
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
