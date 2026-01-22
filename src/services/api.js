import apiClient from "./apiClient";

// Authentication APIs
export const authAPI = {
  login: (username, password) =>
    apiClient.post("/auth/login", { username, password }),
  logout: () => apiClient.post("/auth/logout"),
  refreshToken: () => apiClient.post("/auth/refresh-token"),
};

// Users APIs
export const usersAPI = {
  getAll: () => apiClient.get("/users"),
  getById: (id) => apiClient.get(`/users/${id}`),
  create: (data) => apiClient.post("/users", data),
  update: (id, data) => apiClient.put(`/users/${id}`, data),
  delete: (id) => apiClient.delete(`/users/${id}`),
};

// Restaurants APIs
export const restaurantsAPI = {
  // GET - Get all restaurants
  getAll: () => apiClient.get("/restaurants"),

  // GET - Get restaurant by ID
  getById: (id) => apiClient.get(`/restaurants/${id}`),

  // POST - Create new restaurant
  create: (data) => apiClient.post("/restaurants", data),

  // PUT - Replace entire restaurant
  update: (id, data) => apiClient.put(`/restaurants/${id}`, data),

  // PATCH - Partially update restaurant
  patch: (id, data) => apiClient.patch(`/restaurants/${id}`, data),

  // DELETE - Delete restaurant
  delete: (id) => apiClient.delete(`/restaurants/${id}`),
};

// Tables APIs
export const tablesAPI = {
  getAll: () => apiClient.get("/tables"),
  getById: (id) => apiClient.get(`/tables/${id}`),
  create: (data) => apiClient.post("/tables", data),
  update: (id, data) => apiClient.put(`/tables/${id}`, data),
  delete: (id) => apiClient.delete(`/tables/${id}`),
};

// Menu Categories APIs
export const menuCategoriesAPI = {
  getAll: () => apiClient.get("/menu-categories"),
  getById: (id) => apiClient.get(`/menu-categories/${id}`),
  create: (data) => apiClient.post("/menu-categories", data),
  update: (id, data) => apiClient.put(`/menu-categories/${id}`, data),
  delete: (id) => apiClient.delete(`/menu-categories/${id}`),
};

// Menu Items APIs
export const menuItemsAPI = {
  getAll: () => apiClient.get("/menu-items"),
  getById: (id) => apiClient.get(`/menu-items/${id}`),
  create: (data) => apiClient.post("/menu-items", data),
  update: (id, data) => apiClient.put(`/menu-items/${id}`, data),
  delete: (id) => apiClient.delete(`/menu-items/${id}`),
};

// Orders APIs
export const ordersAPI = {
  getAll: () => apiClient.get("/orders"),
  getById: (id) => apiClient.get(`/orders/${id}`),
  create: (data) => apiClient.post("/orders", data),
  update: (id, data) => apiClient.put(`/orders/${id}`, data),
  delete: (id) => apiClient.delete(`/orders/${id}`),
};

// Order Items APIs
export const orderItemsAPI = {
  getAll: () => apiClient.get("/order-items"),
  getById: (id) => apiClient.get(`/order-items/${id}`),
  create: (data) => apiClient.post("/order-items", data),
  update: (id, data) => apiClient.put(`/order-items/${id}`, data),
  delete: (id) => apiClient.delete(`/order-items/${id}`),
};

// Kitchen Orders APIs
export const kitchenOrdersAPI = {
  getAll: () => apiClient.get("/kitchen-orders"),
  getById: (id) => apiClient.get(`/kitchen-orders/${id}`),
  create: (data) => apiClient.post("/kitchen-orders", data),
  update: (id, data) => apiClient.put(`/kitchen-orders/${id}`, data),
  delete: (id) => apiClient.delete(`/kitchen-orders/${id}`),
};
