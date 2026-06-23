const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const dishRoutes = require('./routes/dishRoutes');
const Dish = require('./models/Dish');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);

// CORS configuration for Express
const corsOptions = {
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
};
app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use('/api/dishes', dishRoutes);

// Socket.io configuration
const io = new Server(server, {
  cors: corsOptions,
});

// Setup Mongoose Change Stream to listen for direct DB changes
// Note: Change streams require a MongoDB Replica Set (which Atlas uses by default)
const setupChangeStream = () => {
  const dishChangeStream = Dish.watch();

  dishChangeStream.on('change', (change) => {
    console.log('Database Change Detected:', change.operationType);
    
    // Broadcast the change to all connected clients
    if (change.operationType === 'update' || change.operationType === 'insert' || change.operationType === 'replace') {
       io.emit('dishUpdated', {
         type: change.operationType,
         documentKey: change.documentKey,
         updateDescription: change.updateDescription,
         fullDocument: change.fullDocument
       });
    }
  });

  dishChangeStream.on('error', (err) => {
     console.error('Change Stream Error:', err);
  });
};

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Start change stream only if connected to replica set, otherwise we might get an error
// For local testing without replica set, change stream might fail, so we catch it
try {
   mongoose.connection.once('open', () => {
      setupChangeStream();
   });
} catch (e) {
  console.error("Change stream setup failed (might not be a replica set):", e.message);
}


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Expose io to make it accessible in controllers if needed (though change streams cover most cases)
app.set('io', io);
