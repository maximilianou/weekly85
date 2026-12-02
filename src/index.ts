import express from 'express';
import { sequelize } from './database/database';
import productRoutes from './routes/products';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/products', productRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Ecommerce Catalog API is running' });
});

// Database connection and server start
sequelize.authenticate()
  .then(() => {
    console.log('Database connection has been established successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Unable to connect to the database:', error);
  });

export default app;