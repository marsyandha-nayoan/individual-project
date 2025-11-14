const request = require('supertest');
const app = require('../app');
const { sequelize, User } = require('../models');
const { signToken } = require('../helpers/jwt');

beforeAll(async () => {
  await sequelize.drop();
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth Routes', () => {
  test('POST /auth/register - success', async () => {
    const res = await request(app).post('/auth/register').send({
      username: 'tester',
      email: 'test@example.com',
      password: '12345'
    });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('message', 'User registered successfully');
    expect(res.body.user).toHaveProperty('email', 'test@example.com');
  });

  test('POST /auth/login - success', async () => {
    const res = await request(app).post('/auth/login').send({
      email: 'test@example.com',
      password: '12345'
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('access_token');
  });

  test('POST /auth/login - fail wrong password', async () => {
    const res = await request(app).post('/auth/login').send({
      email: 'test@example.com',
      password: 'salah'
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('message', 'Invalid email or password');
  });
});
