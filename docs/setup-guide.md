# Setup & Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas Account (A free cluster provides a Replica Set, which is required for Change Streams).

### 1. Database Setup (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Go to **Database Access** and create a user with read/write privileges.
3. Go to **Network Access** and whitelist your IP address (or `0.0.0.0/0` for testing).
4. Click **Connect** on your cluster, choose "Connect your application", and copy the connection string.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` folder.
2. Run `npm install`.
3. Create a `.env` file in the `backend` folder and add the following:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   FRONTEND_URL=http://localhost:5173
   ```
   *(Note: Remember to replace `<username>` and `<password>` in your connection string).*
4. Run the seeder to populate the database with initial dishes:
   ```bash
   node seeder.js
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder.
2. Run `npm install`.
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. The dashboard will be available at `http://localhost:5173`.

---

## Production Deployment Guide

### 1. MongoDB Atlas
Your database is already hosted on Atlas. Ensure the **Network Access** allows connections from your backend hosting provider (usually by whitelisting all IPs `0.0.0.0/0` if the provider's IP is dynamic).

### 2. Backend Deployment (Render / Railway)

**Using Render (Free Tier):**
1. Push your code to a GitHub repository.
2. Go to [Render](https://render.com/) and create a new **Web Service**.
3. Connect your GitHub repository.
4. Settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Go to **Environment Variables** and add:
   - `MONGO_URI`: Your MongoDB connection string.
   - `FRONTEND_URL`: The URL of your Vercel frontend (you can set this to `*` temporarily, then update it after Vercel deployment).
6. Click **Deploy**.

### 3. Frontend Deployment (Vercel)

**Using Vercel (Free Tier):**
1. Go to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Import your GitHub repository.
3. In the **Framework Preset**, select `Vite`.
4. Set the **Root Directory** to `frontend`.
5. Go to **Environment Variables** and add:
   - `VITE_API_URL`: The URL of your deployed backend on Render (e.g., `https://dish-management-backend.onrender.com`).
6. Click **Deploy**.

### Post-Deployment Check
1. Update your backend Render environment variable `FRONTEND_URL` to match your exact Vercel URL to secure CORS.
2. Open your Vercel link. The dashboard should load and fetch data from your Render backend.
