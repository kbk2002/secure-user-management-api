process.env.JWT_SECRET = 'test_secret';
process.env.DB_FILE = ':memory:';

const request = require('supertest');
const app = require('../src/app');

describe('Authentication API', () => {
  test('registers a user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      username: 'testuser',
      email: 'test@example.com',
      password: 'Password123!'
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.username).toBe('testuser');
    expect(res.body.password_hash).toBeUndefined();
  });

  test('logs in user and returns token', async () => {
    const res = await request(app).post('/api/auth/login').send({
      username: 'testuser',
      password: 'Password123!'
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('returns authenticated profile', async () => {
    const login = await request(app).post('/api/auth/login').send({
      username: 'testuser',
      password: 'Password123!'
    });

    const res = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${login.body.token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe('test@example.com');
  });

  test('rejects profile request without token', async () => {
    const res = await request(app).get('/api/auth/profile');
    expect(res.statusCode).toBe(401);
  });
});
