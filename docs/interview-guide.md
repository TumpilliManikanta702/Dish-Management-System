# Interview Readiness Guide

This guide explains the major files, technology choices, tradeoffs, and future scalability improvements for the technical screening.

## 1. Explanation of Major Files

### Backend
- **`backend/server.js`**: The core of the backend. It initializes Express, sets up CORS to accept requests from the frontend, defines the REST API routes, starts the HTTP server, and configures Socket.IO. Crucially, it sets up a **MongoDB Change Stream**. This stream listens to any operations (insert/update/replace) on the `Dish` collection directly at the database level and broadcasts these changes to all connected clients via WebSockets.
- **`backend/models/Dish.js`**: Defines the Mongoose schema for a dish, ensuring data consistency (e.g., `dishId` must be unique and required).
- **`backend/controllers/dishController.js`**: Contains the business logic for fetching dishes and toggling their published status. It separates logic from routing, making the code more testable and readable.

### Frontend
- **`frontend/src/App.jsx`**: The main orchestrator. It fetches the initial dish data via REST API and establishes a Socket.IO connection. It listens for `dishUpdated` events to refresh the UI. It also implements optimistic UI updates when a user toggles a dish, providing instant visual feedback before the server responds.
- **`frontend/src/components/DishCard.jsx`**: A reusable presentational component that displays a dish's image, name, ID, and its published status using dynamic CSS classes.
- **`frontend/src/services/api.js`**: Abstracts the Axios calls to the backend, keeping the React components clean and focused on UI logic.

## 2. Why Each Technology Was Chosen
- **Node.js + Express**: Ideal for I/O-heavy applications like real-time dashboards. Express provides a minimalist, unopinionated routing structure.
- **MongoDB + Mongoose**: Document-based storage fits JSON data perfectly. Mongoose provides a strict schema layer over MongoDB, preventing bad data. MongoDB Replica Sets allow for Change Streams, which is essential for the "update directly in database" bonus requirement.
- **React.js + Vite**: React's component-based architecture is perfect for dashboards. Vite was chosen over Create React App (CRA) due to its significantly faster cold starts and Hot Module Replacement (HMR).
- **Socket.IO**: Provides a robust, cross-browser WebSocket abstraction with automatic reconnection and fallback mechanisms.
- **Vanilla CSS**: Chosen for maximum control and to demonstrate strong fundamental CSS skills (flexbox, grid, custom properties) without relying on heavy frameworks, ensuring a lightweight bundle while still achieving a modern, premium aesthetic (glassmorphism, micro-animations).

## 3. Tradeoffs Made
- **Refetching vs. Granular State Updates**: In `App.jsx`, when a Socket.IO update is received, the app refetches the entire list of dishes (`loadDishes()`). *Tradeoff*: This is incredibly reliable and ensures the frontend is perfectly synced with the backend without writing complex reducer logic to merge individual fields. However, it requires a network request for the full list. For a small dataset (menu items), this is perfectly acceptable and prevents state-drift. For a massive dataset, granular state updates using the `updateDescription` from the change stream would be necessary.
- **Optimistic UI vs. Wait for Server**: The frontend instantly toggles the UI button before the server responds. *Tradeoff*: Improves perceived performance drastically, but requires extra logic to revert the state if the API call fails.
- **Vanilla CSS vs. Component Libraries (MUI/Tailwind)**: *Tradeoff*: Writing custom CSS takes slightly longer initially but avoids the bloat and generic look of pre-built component libraries, allowing for a truly custom, premium aesthetic.
- **Derived State vs. Multiple UseStates**: By using `useMemo` for search/filtering and statistics cards, we avoid desynchronization bugs that happen when maintaining separate `filteredDishes` and `totalDishes` states. The tradeoff is computing these on every render, but `useMemo` mitigates this performance cost.
- **Skeleton Loaders vs. Spinners**: Implementing CSS-animated skeleton cards requires more code than a single spinner, but it drastically reduces layout shift and provides a much stronger perception of speed to the user.

## 4. Scalability Improvements (Future)
- **Pagination / Infinite Scroll**: If the restaurant has thousands of dishes, the initial payload would be too large. We would need to implement cursor-based pagination.
- **Redis Pub/Sub**: If we scale the backend to multiple Node.js instances (e.g., using Kubernetes), a single Socket.IO server won't know about connected clients on other instances. We would need to introduce a Redis adapter for Socket.IO to pass messages between instances.
- **State Management**: As the dashboard grows to include orders, staff management, and inventory, moving state from `App.jsx` to a global store like Redux Toolkit or Zustand would become necessary.
- **Granular Socket Updates**: Instead of refetching the whole list on a socket event, the frontend could parse the `documentKey` and `updateDescription` to patch only the specific fields of the specific dish in the local state.
