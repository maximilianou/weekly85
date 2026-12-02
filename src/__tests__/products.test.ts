import request from 'supertest';
import app from '../index';

describe('Product API', () => {
  it('should return all products', async () => {
    const response = await request(app).get('/products');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should create a new product', async () => {
    const newProduct = {
      name: 'Test Product',
      description: 'This is a test product',
      price: 29.99,
      image_url: 'https://example.com/test.jpg'
    };

    const response = await request(app)
      .post('/products')
      .send(newProduct)
      .expect(201);

    expect(response.body.name).toBe(newProduct.name);
    expect(response.body.price).toBe(newProduct.price);
  });

  it('should return a product by ID', async () => {
    // First create a product to get its ID
    const newProduct = {
      name: 'Test Product for Get',
      description: 'This is a test product for get',
      price: 19.99
    };

    const createResponse = await request(app)
      .post('/products')
      .send(newProduct)
      .expect(201);

    const productId = createResponse.body.id;

    // Now fetch the created product
    const response = await request(app).get(`/products/${productId}`);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe(newProduct.name);
  });
});