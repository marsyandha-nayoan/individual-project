const request = require('supertest');
const app = require('../app');
const { sequelize, User, AIRequest } = require('../models');
const { signToken } = require('../helpers/jwt');
const axios = require('axios');

jest.mock('axios');

let token;

beforeAll(async () => {
  await sequelize.drop();
  await sequelize.sync({ force: true });
  const user = await User.create({
    username: 'aiUser',
    email: 'ai@example.com',
    password: '12345'
  });
  token = signToken({ id: user.id, email: user.email });
});

afterAll(async () => {
  await sequelize.close();
});

describe('AI Routes', () => {
  test('POST /ai/recommend - success mocked', async () => {
    axios.post.mockResolvedValueOnce({
      data: {
        candidates: [{
          content: { parts: [{ text: JSON.stringify({
            flowerName: 'Rose',
            meaning: 'Love',
            description: 'Soft and poetic connection to love.'
          }) }] }
        }]
      }
    });

    axios.get.mockResolvedValueOnce({
      data: { results: [{ scientificName: 'Rosa', kingdom: 'Plantae', family: 'Rosaceae', key: 123 }] }
    });

    const res = await request(app)
      .post('/ai/recommend')
      .set('Authorization', `Bearer ${token}`)
      .send({ mood: 'happy' });

    expect(res.status).toBe(200);
    expect(res.body.data.flowerName).toBe('Rose');
  });
});
