/**
 * Application Configuration
 * Centralized configuration for the POS application
 */

const config = {
  // API Configuration
  api: {
    // Base URL for API requests
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",

    // Request timeout in milliseconds
    timeout: 30000,

    // Enable/disable logging of API calls
    enableLogging: import.meta.env.DEV,
  },

  // Authentication
  auth: {
    // Key for storing JWT token in localStorage
    tokenKey: "token",

    // Key for storing user info in localStorage
    userKey: "user",

    // Token refresh interval (optional)
    refreshInterval: 24 * 60 * 60 * 1000, // 24 hours
  },

  // Application Info
  app: {
    name: import.meta.env.VITE_APP_NAME || "Restaurant POS",
    version: import.meta.env.VITE_APP_VERSION || "1.0.0",
    environment: import.meta.env.MODE,
  },

  // Feature Flags
  features: {
    enableMockData: false,
    enableDebugMode: import.meta.env.DEV,
  },
};

export default config;
