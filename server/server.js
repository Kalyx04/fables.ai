import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import fictionRoutes from './routes/fictionRoutes.js';
import chapterRoutes from './routes/chapterRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { seedInitialData } from './seed.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/fictions', fictionRoutes);
app.use('/api/chapters', chapterRoutes);
app.use('/api/users', userRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Fables.ai REST API', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;

// Connect Database & Start Server
const startServer = async () => {
  await connectDB();
  await seedInitialData();

  app.listen(PORT, () => {
    console.log(`[Fables API] Server running on http://localhost:${PORT}`);
  });
};

startServer();
