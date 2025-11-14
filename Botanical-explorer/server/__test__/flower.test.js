const request = require('supertest');
const app = require('../app');

describe('Flower Routes', () => {
  test('GET /flowers/search - should return flowers', async () => {
    const res = await request(app).get('/flowers/search?q=rose');
    expect(res.status).toBe(200);
    expect(res.body.results).toBeInstanceOf(Array);
  });

  test('GET /flowers/popular - should return popular flowers', async () => {
    const res = await request(app).get('/flowers/popular');
    expect(res.status).toBe(200);
    expect(res.body.results.length).toBeGreaterThan(0);
  });
});
