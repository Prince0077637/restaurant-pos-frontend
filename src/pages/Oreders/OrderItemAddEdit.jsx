import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { orderItemAPI } from "../../services/api";
import "./OrderItemAddEdit.css";

export default function OrderItemAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    orderNumber: "",
    itemName: "",
    quantity: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadOrderItem();
    }
  }, [id]);

  const loadOrderItem = async () => {
    setLoading(true);
    try {
      const data = await orderItemAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          orderNumber: data.orderNumber,
          itemName: data.itemName,
          quantity: data.quantity,
          price: data.price,
        });
      }
    } catch (err) {
      setError("Failed to load order item");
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
      !formData.itemName.trim() ||
      !formData.quantity ||
      !formData.price.trim()
    ) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await orderItemAPI.update(parseInt(id), formData);
      } else {
        await orderItemAPI.create(formData);
      }
      navigate("/order-items");
    } catch (err) {
      setError("Failed to save order item");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/order-items");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Order Item" : "Add Order Item"}</h2>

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
            <label htmlFor="itemName">Item Name *</label>
            <input
              type="text"
              id="itemName"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g., Caesar Salad"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., 2"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="text"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., $8.99"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Saving..." : isEditing ? "Update Item" : "Add Item"}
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
