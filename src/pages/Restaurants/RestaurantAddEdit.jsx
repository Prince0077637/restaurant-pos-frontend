import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { restaurantAPI } from "../../services/api";
import "./RestaurantAddEdit.css";

export default function RestaurantAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadRestaurant();
    }
  }, [id]);

  const loadRestaurant = async () => {
    setLoading(true);
    try {
      const data = await restaurantAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          name: data.name,
          location: data.location,
          phone: data.phone,
        });
      }
    } catch (err) {
      setError("Failed to load restaurant");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.phone.trim()
    ) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await restaurantAPI.update(parseInt(id), formData);
      } else {
        await restaurantAPI.create(formData);
      }
      navigate("/restaurants");
    } catch (err) {
      setError("Failed to save restaurant");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/restaurants");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Restaurant" : "Add New Restaurant"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Restaurant Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Main Branch"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Downtown"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g., 555-1234"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading
                ? "Saving..."
                : isEditing
                  ? "Update Restaurant"
                  : "Add Restaurant"}
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
