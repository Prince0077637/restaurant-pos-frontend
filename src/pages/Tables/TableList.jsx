import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

// Mock initial data
const INITIAL_TABLES = [
  {
    id: 1,
    tableNumber: "01",
    capacity: 4,
    status: "Available",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    tableNumber: "02",
    capacity: 4,
    status: "Occupied",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    tableNumber: "03",
    capacity: 6,
    status: "Available",
    createdAt: new Date().toISOString(),
  },
];

export default function TableList() {
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    tableNumber: "",
    capacity: "",
    status: "Available",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTables = localStorage.getItem("tables");
    if (savedTables) {
      try {
        setTables(JSON.parse(savedTables));
      } catch (err) {
        console.error("Error parsing saved tables:", err);
        setTables(INITIAL_TABLES);
        localStorage.setItem("tables", JSON.stringify(INITIAL_TABLES));
      }
    } else {
      setTables(INITIAL_TABLES);
      localStorage.setItem("tables", JSON.stringify(INITIAL_TABLES));
    }
  }, []);

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ tableNumber: "", capacity: "", status: "Available" });
    setShowModal(true);
  };

  const handleEdit = (table) => {
    navigate(`/tables/${table.id}?edit=true`);
  };

  const handleDelete = (table) => {
    if (
      confirm(
        `Delete Table ${table.tableNumber}? This action cannot be undone.`,
      )
    ) {
      const updatedTables = tables.filter((t) => t.id !== table.id);
      setTables(updatedTables);
      localStorage.setItem("tables", JSON.stringify(updatedTables));
      showSuccess(`Table ${table.tableNumber} deleted successfully`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.tableNumber.trim() || !formData.capacity) {
      alert("Please fill in all fields");
      return;
    }

    let updatedTables;
    if (editingId) {
      updatedTables = tables.map((t) =>
        t.id === editingId
          ? {
              ...t,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : t,
      );
      showSuccess("Table updated successfully");
    } else {
      updatedTables = [
        ...tables,
        {
          ...formData,
          id: Math.max(...tables.map((t) => t.id), 0) + 1,
          createdAt: new Date().toISOString(),
        },
      ];
      showSuccess("Table created successfully");
    }

    setTables(updatedTables);
    localStorage.setItem("tables", JSON.stringify(updatedTables));
    setShowModal(false);
    setFormData({ tableNumber: "", capacity: "", status: "Available" });
  };

  const columns = [
    { key: "tableNumber", label: "Table #" },
    { key: "capacity", label: "Capacity" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <PageHeader title="Tables" onAddClick={handleAddClick} />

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

      {tables.length === 0 ? (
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
            No tables found
          </p>
          <p style={{ fontSize: "14px" }}>Click "Add Table" to create one</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={tables}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Table" : "Add New Table"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Table Number *</label>
            <input
              type="text"
              value={formData.tableNumber}
              onChange={(e) =>
                setFormData({ ...formData, tableNumber: e.target.value })
              }
              placeholder="e.g., 01"
              required
            />
          </div>
          <div className="form-group">
            <label>Capacity *</label>
            <input
              type="number"
              value={formData.capacity}
              onChange={(e) =>
                setFormData({ ...formData, capacity: e.target.value })
              }
              placeholder="e.g., 4"
              required
            />
          </div>
          <div className="form-group">
            <label>Status *</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update Table" : "Add Table"}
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
      `}</style>
    </div>
  );
}
