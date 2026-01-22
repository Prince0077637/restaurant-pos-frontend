import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

const ROLE_MENU = {
  Manager: [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/restaurants", label: "Restaurants", icon: "🍽️" },
    { path: "/users", label: "Users", icon: "👥" },
    { path: "/tables", label: "Tables", icon: "🪑" },
    { path: "/menu-categories", label: "Menu Categories", icon: "📂" },
    { path: "/menu-items", label: "Menu Items", icon: "🍴" },
    { path: "/orders", label: "Orders", icon: "📋" },
    { path: "/order-items", label: "Order Items", icon: "🛒" },
    { path: "/kitchen-orders", label: "Kitchen Orders", icon: "👨‍🍳" },
  ],
  Waiter: [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/tables", label: "Tables", icon: "🪑" },
    { path: "/orders", label: "Orders", icon: "📋" },
    { path: "/menu-items", label: "Menu Items", icon: "🍴" },
  ],
  Chef: [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/kitchen-orders", label: "Kitchen Orders", icon: "👨‍🍳" },
    { path: "/menu-items", label: "Menu Items", icon: "🍴" },
  ],
  Cashier: [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/orders", label: "Orders", icon: "📋" },
    { path: "/order-items", label: "Order Items", icon: "🛒" },
  ],
};

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = ROLE_MENU[user?.role] || ROLE_MENU.Manager;

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="brand-icon">🍕</span>
          {!isCollapsed && <span className="brand-text">POS System</span>}
        </div>
        <button
          className="toggle-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      <div
        className="sidebar-user"
        style={{ display: isCollapsed ? "none" : "block" }}
      >
        <div className="user-avatar">👤</div>
        <div className="user-info">
          <p className="user-name">
            {user?.fullName || user?.username || "User"}
          </p>
          <p className="user-role">{user?.role || "Manager"}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${isActive(item.path) ? "active" : ""}`}
                title={isCollapsed ? item.label : ""}
              >
                <span className="nav-icon">{item.icon}</span>
                {!isCollapsed && (
                  <span className="nav-label">{item.label}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        {!isCollapsed && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
