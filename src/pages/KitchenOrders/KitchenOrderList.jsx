import React, { useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import Modal from "../../components/Modal/Modal";
import Table from "../../components/Table/Table";

export default function KitchenOrderList() {
  const [kitchenOrders, setKitchenOrders] = useState([
    {
      id: 1,
      orderNumber: "ORD001",
      items: "Caesar Salad, Chicken",
      status: "Preparing",
    },
    { id: 2, orderNumber: "ORD002", items: "Chocolate Cake", status: "Ready" },
    {
      id: 3,
      orderNumber: "ORD003",
      items: "Pasta Carbonara",
      status: "In Queue",
    },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    orderNumber: "",
    items: "",
    status: "In Queue",
  });
  const [editingId, setEditingId] = useState(null);

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ orderNumber: "", items: "", status: "In Queue" });
    setShowModal(true);
  };

  const handleEdit = (order) => {
    setEditingId(order.id);
    setFormData(order);
    setShowModal(true);
  };

  const handleDelete = (order) => {
    if (confirm(`Delete Kitchen Order ${order.orderNumber}?`)) {
      setKitchenOrders(kitchenOrders.filter((k) => k.id !== order.id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setKitchenOrders(
        kitchenOrders.map((k) =>
          k.id === editingId ? { ...formData, id: editingId } : k,
        ),
      );
    } else {
      setKitchenOrders([...kitchenOrders, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const columns = [
    { key: "orderNumber", label: "Order #" },
    { key: "items", label: "Items" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <PageHeader title="Kitchen Orders" onAddClick={handleAddClick} />
      <Table
        columns={columns}
        data={kitchenOrders}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Kitchen Order" : "Add Kitchen Order"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Order Number</label>
            <input
              type="text"
              value={formData.orderNumber}
              onChange={(e) =>
                setFormData({ ...formData, orderNumber: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group">
            <label>Items</label>
            <textarea
              value={formData.items}
              onChange={(e) =>
                setFormData({ ...formData, items: e.target.value })
              }
              rows="3"
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option value="In Queue">In Queue</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready">Ready</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? "Update" : "Add"}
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
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          font-family: inherit;
        }
        .form-group input:focus,
        .form-group textarea:focus,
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
