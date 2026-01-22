import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { kitchenOrderAPI } from "../../services/api";
import "./KitchenOrderAddEdit.css";

export default function KitchenOrderAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    orderNumber: "",
    items: "",
    status: "In Queue",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadKitchenOrder();
    }
  }, [id]);

  const loadKitchenOrder = async () => {
    setLoading(true);
    try {
      const data = await kitchenOrderAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          orderNumber: data.orderNumber,
          items: data.items,
          status: data.status,
        });
      }
    } catch (err) {
      setError("Failed to load kitchen order");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.orderNumber.trim() || !formData.items.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await kitchenOrderAPI.update(parseInt(id), formData);
      } else {
        await kitchenOrderAPI.create(formData);
      }
      navigate("/kitchen-orders");
    } catch (err) {
      setError("Failed to save kitchen order");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/kitchen-orders");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Kitchen Order" : "Add Kitchen Order"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="orderNumber">Order Number *</label>
            <input
              type="text"
              id="orderNumber"
              name="orderNumber"
              value={formData.orderNumber}
              onChange={handleChange}
              placeholder="e.g., ORD001"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="items">Items *</label>
            <textarea
              id="items"
              name="items"
              value={formData.items}
              onChange={handleChange}
              placeholder="e.g., Caesar Salad, Chicken"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="In Queue">In Queue</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready">Ready</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Saving..." : isEditing ? "Update Order" : "Add Order"}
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
