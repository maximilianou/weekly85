# Ecommerce Catalog System

A simple ecommerce catalog system with product name, description, price and image using TypeScript and PostgreSQL.

## Features

- Create, read, update, and delete products
- Store product information including name, description, price, and image URL
- RESTful API endpoints
- Simple HTML frontend to display products

## Technologies Used

- **Backend**: TypeScript, Express.js, Sequelize ORM
- **Database**: PostgreSQL
- **Frontend**: HTML, JavaScript

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure database connection in `.env` file (use `.env.example` as reference)
4. Run database migrations:
   ```bash
   npx sequelize-cli db:migrate
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /` - Health check
- `GET /products` - Get all products
- `GET /products/:id` - Get a specific product
- `POST /products` - Create a new product
- `PUT /products/:id` - Update an existing product
- `DELETE /products/:id` - Delete a product

## Project Structure

```
.
├── src/
│   ├── database/
│   │   ├── models/          # Database models
│   │   └── migrations/      # Database migrations
│   ├── routes/              # API routes
│   └── index.ts             # Main application file
├── public/                  # Static files (frontend)
├── package.json
└── README.md
```

## Testing

Run tests with:
```bash
npm test
```