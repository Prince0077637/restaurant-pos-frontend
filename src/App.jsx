import "./App.css";
import Layout from "./components/Layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Restaurants from "./pages/Restaurants/RestaurantList";
import RestaurantAddEdit from "./pages/Restaurants/RestaurantAddEdit";
import UserList from "./pages/Users/UserList";
import UserAddEdit from "./pages/Users/UserAddEdit";
import TableList from "./pages/Tables/TableList";
import TableAddEdit from "./pages/Tables/TableAddEdit";
import MenuCategoryList from "./pages/Menu/MenuCategoryList";
import MenuCategoryAddEdit from "./pages/Menu/MenuCategoryAddEdit";
import MenuItemList from "./pages/Menu/MenuItemList";
import MenuItemAddEdit from "./pages/Menu/MenuItemAddEdit";
import OrderList from "./pages/Oreders/OrderList";
import OrderAddEdit from "./pages/Oreders/OrderAddEdit";
import OrderItemList from "./pages/Oreders/OrderItemList";
import OrderItemAddEdit from "./pages/Oreders/OrderItemAddEdit";
import KitchenOrders from "./pages/KitchenOrders/KitchenOrderList";
import KitchenOrderAddEdit from "./pages/KitchenOrders/KitchenOrderAddEdit";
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
        <Route path="restaurants/addedit" element={<RestaurantAddEdit />} />
        <Route path="restaurants/addedit/:id" element={<RestaurantAddEdit />} />
        <Route path="users" element={<UserList />} />
        <Route path="users/addedit" element={<UserAddEdit />} />
        <Route path="users/addedit/:id" element={<UserAddEdit />} />
        <Route path="tables" element={<TableList />} />
        <Route path="tables/addedit" element={<TableAddEdit />} />
        <Route path="tables/addedit/:id" element={<TableAddEdit />} />
        <Route path="menu-categories" element={<MenuCategoryList />} />
        <Route
          path="menu-categories/addedit"
          element={<MenuCategoryAddEdit />}
        />
        <Route
          path="menu-categories/addedit/:id"
          element={<MenuCategoryAddEdit />}
        />
        <Route path="menu-items" element={<MenuItemList />} />
        <Route path="menu-items/addedit" element={<MenuItemAddEdit />} />
        <Route path="menu-items/addedit/:id" element={<MenuItemAddEdit />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="orders/addedit" element={<OrderAddEdit />} />
        <Route path="orders/addedit/:id" element={<OrderAddEdit />} />
        <Route path="order-items" element={<OrderItemList />} />
        <Route path="order-items/addedit" element={<OrderItemAddEdit />} />
        <Route path="order-items/addedit/:id" element={<OrderItemAddEdit />} />
        <Route path="kitchen-orders" element={<KitchenOrders />} />
        <Route
          path="kitchen-orders/addedit"
          element={<KitchenOrderAddEdit />}
        />
        <Route
          path="kitchen-orders/addedit/:id"
          element={<KitchenOrderAddEdit />}
        />
      </Route>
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
