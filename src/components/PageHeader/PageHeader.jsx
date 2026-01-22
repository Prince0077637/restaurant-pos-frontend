import React from "react";
import "./PageHeader.css";

export default function PageHeader({ title, onAddClick }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <button className="btn-add" onClick={onAddClick}>
        + Add New
      </button>
    </div>
  );
}
