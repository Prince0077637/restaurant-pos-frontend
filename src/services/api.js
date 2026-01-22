// API Service - Mock API with localStorage backend
// This simulates real API calls (GET, POST, PUT, DELETE)

const API_BASE = "http://localhost:3000/api";

// Simulate network delay
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// ============ RESTAURANTS ============
export const restaurantAPI = {
  // GET all restaurants
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("restaurants");
    return data ? JSON.parse(data) : [];
  },

  // GET single restaurant by ID
  getById: async (id) => {
    await delay();
    const restaurants = JSON.parse(localStorage.getItem("restaurants") || "[]");
    return restaurants.find((r) => r.id === id);
  },

  // POST - Create new restaurant
  create: async (formData) => {
    await delay();
    const restaurants = JSON.parse(localStorage.getItem("restaurants") || "[]");
    const newRestaurant = {
      id: Math.max(...restaurants.map((r) => r.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    restaurants.push(newRestaurant);
    localStorage.setItem("restaurants", JSON.stringify(restaurants));
    return newRestaurant;
  },

  // PUT - Update restaurant
  update: async (id, formData) => {
    await delay();
    const restaurants = JSON.parse(localStorage.getItem("restaurants") || "[]");
    const updated = restaurants.map((r) =>
      r.id === id
        ? { ...r, ...formData, updatedAt: new Date().toISOString() }
        : r,
    );
    localStorage.setItem("restaurants", JSON.stringify(updated));
    return updated.find((r) => r.id === id);
  },

  // DELETE restaurant
  delete: async (id) => {
    await delay();
    const restaurants = JSON.parse(localStorage.getItem("restaurants") || "[]");
    const filtered = restaurants.filter((r) => r.id !== id);
    localStorage.setItem("restaurants", JSON.stringify(filtered));
    return { success: true, message: "Restaurant deleted" };
  },
};

// ============ USERS ============
export const userAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("users");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    return users.find((u) => u.id === id);
  },

  create: async (formData) => {
    await delay();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const newUser = {
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return newUser;
  },

  update: async (id, formData) => {
    await delay();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updated = users.map((u) =>
      u.id === id
        ? { ...u, ...formData, updatedAt: new Date().toISOString() }
        : u,
    );
    localStorage.setItem("users", JSON.stringify(updated));
    return updated.find((u) => u.id === id);
  },

  delete: async (id) => {
    await delay();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const filtered = users.filter((u) => u.id !== id);
    localStorage.setItem("users", JSON.stringify(filtered));
    return { success: true, message: "User deleted" };
  },
};

// ============ TABLES ============
export const tableAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("tables");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const tables = JSON.parse(localStorage.getItem("tables") || "[]");
    return tables.find((t) => t.id === id);
  },

  create: async (formData) => {
    await delay();
    const tables = JSON.parse(localStorage.getItem("tables") || "[]");
    const newTable = {
      id: Math.max(...tables.map((t) => t.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    tables.push(newTable);
    localStorage.setItem("tables", JSON.stringify(tables));
    return newTable;
  },

  update: async (id, formData) => {
    await delay();
    const tables = JSON.parse(localStorage.getItem("tables") || "[]");
    const updated = tables.map((t) =>
      t.id === id
        ? { ...t, ...formData, updatedAt: new Date().toISOString() }
        : t,
    );
    localStorage.setItem("tables", JSON.stringify(updated));
    return updated.find((t) => t.id === id);
  },

  delete: async (id) => {
    await delay();
    const tables = JSON.parse(localStorage.getItem("tables") || "[]");
    const filtered = tables.filter((t) => t.id !== id);
    localStorage.setItem("tables", JSON.stringify(filtered));
    return { success: true, message: "Table deleted" };
  },
};

// ============ MENU CATEGORIES ============
export const menuCategoryAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("menuCategories");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const categories = JSON.parse(
      localStorage.getItem("menuCategories") || "[]",
    );
    return categories.find((c) => c.id === id);
  },

  create: async (formData) => {
    await delay();
    const categories = JSON.parse(
      localStorage.getItem("menuCategories") || "[]",
    );
    const newCategory = {
      id: Math.max(...categories.map((c) => c.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    categories.push(newCategory);
    localStorage.setItem("menuCategories", JSON.stringify(categories));
    return newCategory;
  },

  update: async (id, formData) => {
    await delay();
    const categories = JSON.parse(
      localStorage.getItem("menuCategories") || "[]",
    );
    const updated = categories.map((c) =>
      c.id === id
        ? { ...c, ...formData, updatedAt: new Date().toISOString() }
        : c,
    );
    localStorage.setItem("menuCategories", JSON.stringify(updated));
    return updated.find((c) => c.id === id);
  },

  delete: async (id) => {
    await delay();
    const categories = JSON.parse(
      localStorage.getItem("menuCategories") || "[]",
    );
    const filtered = categories.filter((c) => c.id !== id);
    localStorage.setItem("menuCategories", JSON.stringify(filtered));
    return { success: true, message: "Category deleted" };
  },
};

// ============ MENU ITEMS ============
export const menuItemAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("menuItems");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("menuItems") || "[]");
    return items.find((i) => i.id === id);
  },

  create: async (formData) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("menuItems") || "[]");
    const newItem = {
      id: Math.max(...items.map((i) => i.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    localStorage.setItem("menuItems", JSON.stringify(items));
    return newItem;
  },

  update: async (id, formData) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("menuItems") || "[]");
    const updated = items.map((i) =>
      i.id === id
        ? { ...i, ...formData, updatedAt: new Date().toISOString() }
        : i,
    );
    localStorage.setItem("menuItems", JSON.stringify(updated));
    return updated.find((i) => i.id === id);
  },

  delete: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("menuItems") || "[]");
    const filtered = items.filter((i) => i.id !== id);
    localStorage.setItem("menuItems", JSON.stringify(filtered));
    return { success: true, message: "Item deleted" };
  },
};

// ============ ORDERS ============
export const orderAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("orders");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    return orders.find((o) => o.id === id);
  },

  create: async (formData) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const newOrder = {
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    return newOrder;
  },

  update: async (id, formData) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const updated = orders.map((o) =>
      o.id === id
        ? { ...o, ...formData, updatedAt: new Date().toISOString() }
        : o,
    );
    localStorage.setItem("orders", JSON.stringify(updated));
    return updated.find((o) => o.id === id);
  },

  delete: async (id) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const filtered = orders.filter((o) => o.id !== id);
    localStorage.setItem("orders", JSON.stringify(filtered));
    return { success: true, message: "Order deleted" };
  },
};

// ============ ORDER ITEMS ============
export const orderItemAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("orderItems");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("orderItems") || "[]");
    return items.find((i) => i.id === id);
  },

  create: async (formData) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("orderItems") || "[]");
    const newItem = {
      id: Math.max(...items.map((i) => i.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    localStorage.setItem("orderItems", JSON.stringify(items));
    return newItem;
  },

  update: async (id, formData) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("orderItems") || "[]");
    const updated = items.map((i) =>
      i.id === id
        ? { ...i, ...formData, updatedAt: new Date().toISOString() }
        : i,
    );
    localStorage.setItem("orderItems", JSON.stringify(updated));
    return updated.find((i) => i.id === id);
  },

  delete: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem("orderItems") || "[]");
    const filtered = items.filter((i) => i.id !== id);
    localStorage.setItem("orderItems", JSON.stringify(filtered));
    return { success: true, message: "Order item deleted" };
  },
};

// ============ KITCHEN ORDERS ============
export const kitchenOrderAPI = {
  getAll: async () => {
    await delay();
    const data = localStorage.getItem("kitchenOrders");
    return data ? JSON.parse(data) : [];
  },

  getById: async (id) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("kitchenOrders") || "[]");
    return orders.find((o) => o.id === id);
  },

  create: async (formData) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("kitchenOrders") || "[]");
    const newOrder = {
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    orders.push(newOrder);
    localStorage.setItem("kitchenOrders", JSON.stringify(orders));
    return newOrder;
  },

  update: async (id, formData) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("kitchenOrders") || "[]");
    const updated = orders.map((o) =>
      o.id === id
        ? { ...o, ...formData, updatedAt: new Date().toISOString() }
        : o,
    );
    localStorage.setItem("kitchenOrders", JSON.stringify(updated));
    return updated.find((o) => o.id === id);
  },

  delete: async (id) => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("kitchenOrders") || "[]");
    const filtered = orders.filter((o) => o.id !== id);
    localStorage.setItem("kitchenOrders", JSON.stringify(filtered));
    return { success: true, message: "Kitchen order deleted" };
  },
};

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
