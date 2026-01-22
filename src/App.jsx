import "./App.css";
import Layout from "./components/Layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Restaurants from "./pages/Restaurants/RestaurantList";
import RestaurantDetail from "./pages/Restaurants/RestaurantDetail";
import UserList from "./pages/Users/UserList";
import UserDetail from "./pages/Users/UserDetail";
import TableList from "./pages/Tables/TableList";
import TableDetail from "./pages/Tables/TableDetail";
import MenuCategoryList from "./pages/Menu/MenuCategoryList";
import MenuCategoryDetail from "./pages/Menu/MenuCategoryDetail";
import MenuItemList from "./pages/Menu/MenuItemList";
import OrderList from "./pages/Oreders/OrderList";
import OrderItemList from "./pages/Oreders/OrderItemList";
import KitchenOrders from "./pages/KitchenOrders/KitchenOrderList";
import { AuthProvider, useAuth } from "./context/AuthContext";

import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

function ProtectedRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
      />
      <Route
        path="/"
        element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}
      >
        <Route index element={<Dashboard />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="users" element={<UserList />} />
        <Route path="tables" element={<TableList />} />
        <Route path="menu-categories" element={<MenuCategoryList />} />
        <Route path="menu-items" element={<MenuItemList />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="order-items" element={<OrderItemList />} />
        <Route path="kitchen-orders" element={<KitchenOrders />} />
      </Route>
      <Route
        path="/restaurants/:id"
        element={
          isAuthenticated ? (
            <Layout>
              <RestaurantDetail />
            </Layout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/users/:id"
        element={
          isAuthenticated ? (
            <Layout>
              <UserDetail />
            </Layout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/tables/:id"
        element={
          isAuthenticated ? (
            <Layout>
              <TableDetail />
            </Layout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/menu-categories/:id"
        element={
          isAuthenticated ? (
            <Layout>
              <MenuCategoryDetail />
            </Layout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ProtectedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
