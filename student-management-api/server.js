import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { checkDatabaseConnection } from './config/db.js';
import studentRoutes from './routes/studentRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (
  process.env.CLIENT_ORIGIN ||
  'http://localhost:5173,https://codomax-student-management.netlify.app'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

app.get('/api/health', async (req, res) => {
  const dbStatus = await checkDatabaseConnection();
  const statusCode = dbStatus.connected ? 200 : 503;

  return res.status(statusCode).json({
    success: dbStatus.connected,
    server: 'running',
    port: PORT,
    timestamp: new Date().toISOString(),
    database: dbStatus,
  });
});

app.use('/api/students', studentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, async () => {
  console.log(`Student Management API listening on http://localhost:${PORT}`);
  const dbStatus = await checkDatabaseConnection();
  if (dbStatus.connected) {
    console.log(`MySQL connected: ${dbStatus.message}`);
  } else {
    console.warn(`MySQL connection warning: ${dbStatus.message}`);
  }
});

export default app;
