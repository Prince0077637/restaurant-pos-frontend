# API Service Usage Guide

## Overview
The API service provides GET, POST, PUT, DELETE methods for all entities. It uses localStorage as the backend and simulates network delays.

## Available APIs

```javascript
// Import the API
import { restaurantAPI } from "../../services/api";

// Or for other entities:
import {
  userAPI,
  tableAPI,
  menuCategoryAPI,
  menuItemAPI,
  orderAPI,
  orderItemAPI,
  kitchenOrderAPI,
} from "../../services/api";
```

## API Methods

Each API object has these methods:

### 1. GET All Records
```javascript
const data = await restaurantAPI.getAll();
// Returns: Array of all restaurants
```

### 2. GET Single Record by ID
```javascript
const restaurant = await restaurantAPI.getById(1);
// Returns: Single restaurant object or undefined
```

### 3. CREATE (POST)
```javascript
const newRestaurant = await restaurantAPI.create({
  name: "New Branch",
  location: "Downtown",
  phone: "555-0000"
});
// Returns: Created object with auto-generated ID and timestamps
```

### 4. UPDATE (PUT)
```javascript
const updated = await restaurantAPI.update(1, {
  name: "Updated Name",
  location: "New Location"
});
// Returns: Updated object
```

### 5. DELETE
```javascript
await restaurantAPI.delete(1);
// Returns: { success: true, message: "Restaurant deleted" }
```

## Usage Examples

### In useEffect (Load data on mount)
```javascript
useEffect(() => {
  loadData();
}, []);

const loadData = async () => {
  const data = await restaurantAPI.getAll();
  setRestaurants(data);
};
```

### In handleSubmit (Create/Update)
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (editingId) {
    // UPDATE
    const updated = await restaurantAPI.update(editingId, formData);
    setRestaurants(restaurants.map(r => r.id === editingId ? updated : r));
  } else {
    // CREATE
    const created = await restaurantAPI.create(formData);
    setRestaurants([...restaurants, created]);
  }
  
  setShowModal(false);
};
```

### In handleDelete
```javascript
const handleDelete = async (restaurant) => {
  if (confirm(`Delete "${restaurant.name}"?`)) {
    await restaurantAPI.delete(restaurant.id);
    setRestaurants(restaurants.filter(r => r.id !== restaurant.id));
  }
};
```

## API Entities

1. **restaurantAPI** - Restaurant management
2. **userAPI** - User management
3. **tableAPI** - Table management
4. **menuCategoryAPI** - Menu categories
5. **menuItemAPI** - Menu items
6. **orderAPI** - Orders
7. **orderItemAPI** - Order items
8. **kitchenOrderAPI** - Kitchen orders

## Key Features

- ✅ All methods are **async** (use `await`)
- ✅ **300ms network delay** simulated for realistic API feel
- ✅ Auto-generates **ID** (incremental, starting from max+1)
- ✅ Auto-adds **timestamps** (createdAt, updatedAt)
- ✅ **localStorage** persists data
- ✅ Works **offline** (no backend needed)

## Migration Path (Optional)

When you have a real backend API, simply replace the method implementations in `src/services/api.js` with actual HTTP calls:

```javascript
// Replace this:
export const restaurantAPI = {
  getAll: async () => {
    const data = localStorage.getItem("restaurants");
    return data ? JSON.parse(data) : [];
  },
};

// With this:
export const restaurantAPI = {
  getAll: async () => {
    const response = await fetch('https://api.example.com/restaurants');
    return response.json();
  },
};
```

Your components won't need any changes!
