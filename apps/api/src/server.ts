import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';
import { DataPackSchema } from '@proleague/shared';
import { setupSocketHandlers } from './socketHandlers';
import { setupRoutes } from './routes';
import { setupErrorHandlers } from './errorHandlers';
import { setupMiddleware } from './middleware';

const prisma = new PrismaClient();
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
setupMiddleware(app);

// Routes
setupRoutes(app, prisma);

// Socket.IO
setupSocketHandlers(io, prisma);

// Error handling
setupErrorHandlers(app);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
