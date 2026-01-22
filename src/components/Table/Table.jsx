import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./Table.css";

export default function Table({ columns, data, onEdit, onDelete, onView }) {
  const location = useLocation();
  const isRestaurantPage = location.pathname.includes("restaurants");

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                {columns.map((col) => (
                  <td key={col.key}>{row[col.key] || "-"}</td>
                ))}
                <td className="actions">
                  {isRestaurantPage && (
                    <Link
                      to={`/restaurants/${row.id}`}
                      className="btn-view"
                      title="View Details"
                      style={{
                        display: "inline-block",
                        width: "28px",
                        height: "28px",
                        lineHeight: "28px",
                        textAlign: "center",
                        marginRight: "5px",
                        textDecoration: "none",
                      }}
                    >
                      👁
                    </Link>
                  )}
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(row)}
                    title="Edit"
                  >
                    ✎
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(row)}
                    title="Delete"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 1} className="no-data">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
