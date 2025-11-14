const request = require('supertest');
const app = require('../app');
const { sequelize, User, Favorite } = require('../models');
const { signToken } = require('../helpers/jwt');

let token;

beforeAll(async () => {
  await sequelize.drop();
  await sequelize.sync({ force: true });
  const user = await User.create({
    username: 'favUser',
    email: 'fav@example.com',
    password: '12345'
  });
  token = signToken({ id: user.id, email: user.email });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Favorite Routes', () => {
  test('POST /favorites - success add', async () => {
    const res = await request(app)
      .post('/favorites')
      .set('Authorization', `Bearer ${token}`)
      .send({
        flowerId: 123,
        flowerName: 'Rose',
        scientificName: 'Rosa indica'
      });

    expect(res.status).toBe(201);
    expect(res.body.message).toBe('Flower added to favorites');
  });

  test('GET /favorites - should return list', async () => {
    const res = await request(app)
      .get('/favorites')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.favorites.length).toBeGreaterThan(0);
  });
});
