import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { orderAPI } from "../../services/api";
import "./OrderAddEdit.css";

export default function OrderAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    orderNumber: "",
    table: "",
    total: "",
    status: "Pending",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const data = await orderAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          orderNumber: data.orderNumber,
          table: data.table,
          total: data.total,
          status: data.status,
        });
      }
    } catch (err) {
      setError("Failed to load order");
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
      !formData.orderNumber.trim() ||
      !formData.table.trim() ||
      !formData.total.trim()
    ) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await orderAPI.update(parseInt(id), formData);
      } else {
        await orderAPI.create(formData);
      }
      navigate("/orders");
    } catch (err) {
      setError("Failed to save order");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/orders");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Order" : "Add New Order"}</h2>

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
            <label htmlFor="table">Table *</label>
            <input
              type="text"
              id="table"
              name="table"
              value={formData.table}
              onChange={handleChange}
              placeholder="e.g., 01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="total">Total *</label>
            <input
              type="text"
              id="total"
              name="total"
              value={formData.total}
              onChange={handleChange}
              placeholder="e.g., $45.99"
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
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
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
