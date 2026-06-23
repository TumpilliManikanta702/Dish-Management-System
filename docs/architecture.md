# Architecture & Folder Structure

## High-Level Architecture
The application uses a standard Client-Server architecture with a real-time event-driven layer.

1. **Client (React)**: Fetches initial data via REST APIs. Listens to Socket.IO for real-time updates. Handles optimistic UI updates for better UX.
2. **Server (Express + Node)**: Exposes RESTful endpoints for CRUD operations. Hosts the Socket.IO server.
3. **Database (MongoDB Atlas)**: Stores dish data. A Replica Set is used (default in Atlas) to enable Mongoose Change Streams.
4. **Real-time Sync Loop**: 
   - Dashboard User toggles dish status -> REST API call -> DB updated.
   - DB update triggers Mongoose Change Stream.
   - Change Stream emits `dishUpdated` event via Socket.IO.
   - All connected React clients receive the event and refresh their state.

## Folder Structure

### Backend
- `/config` - Database connection and environment configurations.
- `/controllers` - Request handlers containing business logic (`dishController.js`).
- `/models` - Mongoose schemas (`Dish.js`).
- `/routes` - Express route definitions mapping URLs to controllers (`dishRoutes.js`).
- `/data` - Mock JSON data for seeding the database.
- `server.js` - Application entry point, Express app initialization, Socket.IO server, and Change Streams listener.
- `seeder.js` - Script to clear DB and insert initial mock data.

### Frontend
- `/src/components` - Reusable React components (`DishCard`, `DishList`).
- `/src/services` - API interaction logic (`api.js`).
- `App.jsx` - Main container component handling state and Socket.IO connection.
- `App.css`, `index.css`, component CSS files - Custom styling implementing the modern design system.
