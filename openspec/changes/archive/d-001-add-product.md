# Product Catalog System Design

## Database Schema

### Products Table
- `id` (UUID, primary key)
- `name` (TEXT, not null)
- `description` (TEXT)
- `price` (DECIMAL(10,2), not null)
- `image_url` (TEXT)
- `created_at` (TIMESTAMP, not null, default now)
- `updated_at` (TIMESTAMP, not null, default now)

## API Endpoints

### GET /products
- Retrieve all products
- Response: Array of product objects

### GET /products/{id}
- Retrieve a specific product by ID
- Response: Product object

### POST /products
- Create a new product
- Request body: { name, description, price, image_url }
- Response: Created product object

### PUT /products/{id}
- Update an existing product
- Request body: { name, description, price, image_url }
- Response: Updated product object

### DELETE /products/{id}
- Delete a product by ID
- Response: Success status

## Implementation Details

### Backend
- TypeScript with Express.js framework
- PostgreSQL database with Sequelize ORM
- RESTful API endpoints

### Frontend
- Simple HTML/JavaScript interface to display products
- No complex UI framework required for this minimal implementation

## Data Validation
- Product name is required and cannot be empty
- Price must be a positive decimal number
- Image URL should be a valid URL format (optional validation)