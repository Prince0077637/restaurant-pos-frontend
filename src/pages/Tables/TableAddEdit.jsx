import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { tableAPI } from "../../services/api";
import "./TableAddEdit.css";

export default function TableAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    tableNumber: "",
    capacity: "",
    status: "Available",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadTable();
    }
  }, [id]);

  const loadTable = async () => {
    setLoading(true);
    try {
      const data = await tableAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          tableNumber: data.tableNumber,
          capacity: data.capacity,
          status: data.status,
        });
      }
    } catch (err) {
      setError("Failed to load table");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.tableNumber.trim() || !formData.capacity) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await tableAPI.update(parseInt(id), formData);
      } else {
        await tableAPI.create(formData);
      }
      navigate("/tables");
    } catch (err) {
      setError("Failed to save table");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/tables");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Table" : "Add New Table"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="tableNumber">Table Number *</label>
            <input
              type="text"
              id="tableNumber"
              name="tableNumber"
              value={formData.tableNumber}
              onChange={handleChange}
              placeholder="e.g., 01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity *</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              placeholder="e.g., 4"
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
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Saving..." : isEditing ? "Update Table" : "Add Table"}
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
