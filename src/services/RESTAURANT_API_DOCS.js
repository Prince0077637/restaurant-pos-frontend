/**
 * Restaurant API Documentation
 *
 * Base URL: /restaurants
 *
 * ENDPOINTS:
 *
 * 1. GET /restaurants
 *    - Fetch all restaurants
 *    - Response: Array of restaurant objects
 *    - Example: restaurantsAPI.getAll()
 *
 * 2. GET /restaurants/{id}
 *    - Fetch a specific restaurant by ID
 *    - Parameter: id (number/string)
 *    - Response: Single restaurant object
 *    - Example: restaurantsAPI.getById(1)
 *
 * 3. POST /restaurants
 *    - Create a new restaurant
 *    - Body: { name, location, phone }
 *    - Response: Created restaurant object with ID
 *    - Example: restaurantsAPI.create({ name: "Pizza Palace", location: "Downtown", phone: "555-1234" })
 *
 * 4. PUT /restaurants/{id}
 *    - Replace entire restaurant (full update)
 *    - Parameter: id (number/string)
 *    - Body: { name, location, phone } (all fields required)
 *    - Response: Updated restaurant object
 *    - Example: restaurantsAPI.update(1, { name: "New Name", location: "New Location", phone: "555-9999" })
 *
 * 5. PATCH /restaurants/{id}
 *    - Partially update restaurant
 *    - Parameter: id (number/string)
 *    - Body: { name } or { location } or { phone } (any combination)
 *    - Response: Updated restaurant object
 *    - Example: restaurantsAPI.patch(1, { name: "Updated Name" })
 *
 * 6. DELETE /restaurants/{id}
 *    - Delete a restaurant
 *    - Parameter: id (number/string)
 *    - Response: Success message or deleted restaurant object
 *    - Example: restaurantsAPI.delete(1)
 *
 *
 * RESTAURANT OBJECT STRUCTURE:
 * {
 *   id: number/string,
 *   name: string,
 *   location: string,
 *   phone: string
 * }
 *
 *
 * USAGE EXAMPLES:
 *
 * // Get all restaurants
 * const response = await restaurantsAPI.getAll();
 * console.log(response.data);
 *
 * // Get specific restaurant
 * const response = await restaurantsAPI.getById(1);
 * console.log(response.data);
 *
 * // Create new restaurant
 * const response = await restaurantsAPI.create({
 *   name: "Main Branch",
 *   location: "Downtown",
 *   phone: "555-1234"
 * });
 *
 * // Update entire restaurant
 * const response = await restaurantsAPI.update(1, {
 *   name: "Updated Branch",
 *   location: "New Location",
 *   phone: "555-5678"
 * });
 *
 * // Partial update restaurant
 * const response = await restaurantsAPI.patch(1, {
 *   name: "Renamed Branch"
 * });
 *
 * // Delete restaurant
 * const response = await restaurantsAPI.delete(1);
 *
 *
 * ERROR HANDLING:
 *
 * try {
 *   const response = await restaurantsAPI.getAll();
 * } catch (error) {
 *   console.error("Error:", error.message);
 *   // Handle error
 * }
 *
 *
 * HTTP STATUS CODES:
 * 200 - Success (GET, PUT, PATCH)
 * 201 - Created (POST)
 * 204 - No Content (DELETE)
 * 400 - Bad Request (Invalid data)
 * 401 - Unauthorized (Missing JWT token)
 * 404 - Not Found (Restaurant ID doesn't exist)
 * 500 - Server Error
 *
 *
 * AUTHENTICATION:
 * All endpoints require a valid JWT token in the Authorization header
 * Format: Authorization: Bearer <token>
 * (Automatically handled by apiClient interceptor)
 */

export default {};
