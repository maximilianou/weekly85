import express, { Request, Response } from 'express';
import { Client } from 'pg';

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Health endpoint
app.get('/health', async (req: Request, res: Response) => {
  let dbStatus = null;
  let error = null;

  try {
    const client = new Client({
      connectionString: process.env.DATABASE_URL,
    });
    
    await client.connect();
    await client.query('SELECT 1');
    await client.end();
    
    dbStatus = 'connected';
  } catch (err) {
    error = {
      code: 'DB_CONNECTION_ERROR',
      message: 'Failed to connect to database',
    };
  }

  const response = {
    ok: !error,
    data: dbStatus ? { 
      status: 'ok', 
      database: dbStatus 
    } : null,
    error: error,
  };

  res.status(error ? 500 : 200).json(response);
});

// Handle unknown routes
app.use((req: Request, res: Response) => {
  const response = {
    ok: false,
    data: null,
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
    },
  };
  
  res.status(404).json(response);
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});