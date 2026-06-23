# Dish Management System (V2)

A premium, startup-quality real-time dashboard to manage restaurant menu items. Built with React (Vite), Node.js, Express, MongoDB, and Socket.IO.

## Key Enhancements (V2)
- **Real-Time Statistics**: Dynamic metric cards showing Total, Published, and Draft dishes at a glance.
- **Search & Filtering**: Client-side filtering to quickly locate dishes by name or publish status.
- **Skeleton Loaders**: Polished skeleton grid animations that display while data fetches, dramatically improving perceived UX.
- **Toast Notifications**: Professional, non-intrusive pop-up notifications (via `react-hot-toast`) confirming user actions.
- **Real-Time DB Sync**: Mongoose Change Streams listen to direct database updates and broadcast to the dashboard via WebSockets without refreshing.
- **Optimistic UI Updates**: Toggling publish status instantly updates the UI before the API responds.

## Tech Stack
- **Frontend**: React.js, Vite, Axios, Socket.IO-client, React-Hot-Toast.
- **Backend**: Node.js, Express.js, Socket.IO.
- **Database**: MongoDB Atlas, Mongoose.

## Architecture & Documentation
- [Setup & Deployment Guide](docs/setup-guide.md)
- [Architecture & Folder Structure](docs/architecture.md)
- [API Documentation](docs/api-documentation.md)
- [Interview Readiness Guide](docs/interview-guide.md)

## Quick Start
1. Clone the repository.
2. `cd backend` -> `npm install` -> Create `.env` -> `npm run dev`
3. `cd frontend` -> `npm install` -> `npm run dev`
