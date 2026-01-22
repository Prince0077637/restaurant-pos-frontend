import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import Table from "../../components/Table/Table";
import { userAPI } from "../../services/api";

// Mock initial data
const INITIAL_USERS = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Manager",
    createdAt: new Date().toISOString(),
  },
];

export default function UserList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await userAPI.getAll();
    setUsers(data);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddClick = () => {
    navigate("/users/addedit");
  };

  const handleEdit = (user) => {
    navigate(`/users/addedit/${user.id}`);
  };

  const handleDelete = (user) => {
    if (confirm(`Delete "${user.name}"? This action cannot be undone.`)) {
      userAPI.delete(user.id).then(() => {
        const updatedUsers = users.filter((u) => u.id !== user.id);
        setUsers(updatedUsers);
        showSuccess(`User "${user.name}" deleted successfully`);
      });
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" },
  ];

  return (
    <div>
      <PageHeader title="Users" onAddClick={handleAddClick} />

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

      {users.length === 0 ? (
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
            No users found
          </p>
          <p style={{ fontSize: "14px" }}>Click "Add User" to create one</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={users}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
