import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const useSsl = process.env.DB_SSL === 'true';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_management',
  ...(useSsl
    ? { ssl: { rejectUnauthorized: true } }
    : { allowPublicKeyRetrieval: true }),
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: 0,
});

/**
 * Verifies MySQL connectivity by acquiring and releasing a pooled connection.
 * Returns { connected: boolean, message: string } without crashing the server.
 */
export async function checkDatabaseConnection() {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    return {
      connected: true,
      message: 'MySQL connection pool is healthy.',
    };
  } catch (error) {
    return {
      connected: false,
      message: error.message || 'Unable to connect to MySQL database.',
    };
  }
}

export default pool;
