/**
 * Mock Data Service
 * Provides fallback mock data when backend API is not available
 */

const mockData = {
  restaurants: [
    {
      id: 1,
      name: "Main Branch",
      location: "Downtown",
      phone: "555-1234",
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      name: "North Branch",
      location: "North Side",
      phone: "555-5678",
      createdAt: new Date().toISOString(),
    },
    {
      id: 3,
      name: "South Center",
      location: "South Area",
      phone: "555-9999",
      createdAt: new Date().toISOString(),
    },
  ],
  users: [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "Admin",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Manager",
    },
  ],
  tables: [
    {
      id: 1,
      tableNumber: "01",
      capacity: 4,
      status: "Available",
    },
    {
      id: 2,
      tableNumber: "02",
      capacity: 4,
      status: "Occupied",
    },
    {
      id: 3,
      tableNumber: "03",
      capacity: 6,
      status: "Available",
    },
  ],
};

/**
 * Get mock data for a resource
 * @param {string} resource - Resource name (restaurants, users, tables, etc.)
 * @returns {Array} Mock data array
 */
export const getMockData = (resource) => {
  return mockData[resource] || [];
};

/**
 * Get single mock item by ID
 * @param {string} resource - Resource name
 * @param {number|string} id - Item ID
 * @returns {Object} Mock data item
 */
export const getMockDataById = (resource, id) => {
  const data = mockData[resource] || [];
  return data.find((item) => item.id === parseInt(id) || item.id === id);
};

export default mockData;
