import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { tableAPI } from "../../services/api";

export default function TableList() {
  const [tables, setTables] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  // Load tables from API
  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    try {
      const data = await tableAPI.getAll();
      setTables(data);
    } catch (err) {
      console.error("Error loading tables:", err);
      setTables([]);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/tables/addedit");
  };

  const handleEdit = (table) => {
    navigate(`/tables/addedit/${table.id}`);
  };

  const handleDelete = async (table) => {
    if (
      confirm(
        `Delete Table ${table.tableNumber}? This action cannot be undone.`,
      )
    ) {
      try {
        await tableAPI.delete(table.id);
        await loadTables();
        showSuccess(`Table ${table.tableNumber} deleted successfully`);
      } catch (err) {
        alert("Error deleting table: " + err.message);
      }
    }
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
    </div>
  );
}
