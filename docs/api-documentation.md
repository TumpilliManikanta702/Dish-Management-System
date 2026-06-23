# API Documentation

The Dish Management System exposes a RESTful API built with Express.js. Below are the available endpoints.

## Base URL
In development: `http://localhost:5000`
In production: The URL of your deployed Render/Railway backend.

---

## 1. Get All Dishes

Retrieves a list of all dishes in the database.

*   **URL:** `/api/dishes`
*   **Method:** `GET`
*   **Auth Required:** No

### Success Response

*   **Code:** 200 OK
*   **Content:** An array of dish objects.

```json
[
  {
    "_id": "64b1c2...",
    "dishId": "1",
    "dishName": "Jeera Rice",
    "imageUrl": "https://...",
    "isPublished": false,
    "createdAt": "2023-07-14T10:00:00Z",
    "updatedAt": "2023-07-14T10:00:00Z",
    "__v": 0
  },
  // ... more dishes
]
```

### Error Response
*   **Code:** 500 Internal Server Error
*   **Content:** `{ "success": false, "message": "Server Error", "error": "Details..." }`

---

## 2. Toggle Dish Publish Status

Toggles the `isPublished` boolean field of a specific dish by its `dishId`.

*   **URL:** `/api/dishes/:id/toggle`
*   **Method:** `PATCH`
*   **Auth Required:** No

### URL Parameters

*   `id` (String): The `dishId` of the dish you want to toggle (e.g., `1`). Note: this uses the custom `dishId` field, not the MongoDB `_id`.

### Success Response

*   **Code:** 200 OK
*   **Content:** The updated dish object.

```json
{
  "_id": "64b1c2...",
  "dishId": "1",
  "dishName": "Jeera Rice",
  "imageUrl": "https://...",
  "isPublished": true,
  "createdAt": "2023-07-14T10:00:00Z",
  "updatedAt": "2023-07-14T10:15:00Z",
  "__v": 0
}
```

### Error Responses

*   **Code:** 404 Not Found
    *   **Condition:** If the `dishId` provided does not exist in the database.
    *   **Content:** `{ "success": false, "message": "Dish not found" }`

*   **Code:** 500 Internal Server Error
    *   **Content:** `{ "success": false, "message": "Server Error", "error": "Details..." }`

---

## Real-Time Events (Socket.IO)

While not a REST endpoint, the backend also exposes a WebSocket connection via Socket.IO.

*   **Event Emitted:** `dishUpdated`
*   **Trigger:** Whenever a dish document is inserted, updated, or replaced in the MongoDB database (detected via Mongoose Change Streams).
*   **Payload (Example for an update):**
    ```json
    {
      "type": "update",
      "documentKey": { "_id": "64b1c2..." },
      "updateDescription": {
        "updatedFields": { "isPublished": true },
        "removedFields": []
      }
    }
    ```
