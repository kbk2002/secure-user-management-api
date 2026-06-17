process.env.JWT_SECRET = 'test_secret';
process.env.DB_FILE = ':memory:';

const request = require('supertest');
const app = require('../src/app');

async function registerAndLogin(username, email, role = 'user') {
  await request(app).post('/api/auth/register').send({
    username,
    email,
    password: 'Password123!',
    role
  });
  const login = await request(app).post('/api/auth/login').send({ username, password: 'Password123!' });
  return login.body.token;
}

describe('User Management API', () => {
  test('admin can list users', async () => {
    const token = await registerAndLogin('adminuser', 'admin@example.com', 'admin');
    const res = await request(app).get('/api/users').set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('regular user cannot list all users', async () => {
    const token = await registerAndLogin('normaluser', 'normal@example.com');
    const res = await request(app).get('/api/users').set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(403);
  });
});
