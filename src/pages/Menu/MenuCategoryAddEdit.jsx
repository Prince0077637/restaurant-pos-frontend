import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { menuCategoryAPI } from "../../services/api";
import "./MenuCategoryAddEdit.css";

export default function MenuCategoryAddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadCategory();
    }
  }, [id]);

  const loadCategory = async () => {
    setLoading(true);
    try {
      const data = await menuCategoryAPI.getById(parseInt(id));
      if (data) {
        setFormData({
          name: data.name,
          description: data.description,
        });
      }
    } catch (err) {
      setError("Failed to load category");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await menuCategoryAPI.update(parseInt(id), formData);
      } else {
        await menuCategoryAPI.create(formData);
      }
      navigate("/menu-categories");
    } catch (err) {
      setError("Failed to save category");
    }
    setLoading(false);
  };

  const handleCancel = () => {
    navigate("/menu-categories");
  };

  return (
    <div className="addedit-container">
      <div className="addedit-card">
        <h2>{isEditing ? "Edit Category" : "Add New Category"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Category Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Appetizers"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g., Starters and sides"
              rows="4"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading
                ? "Saving..."
                : isEditing
                  ? "Update Category"
                  : "Add Category"}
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
