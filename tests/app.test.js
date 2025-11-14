const request = require('supertest');
const app = require('../src/app');

describe('Task API', () => {
  test('GET / should return API status', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toContain('running');
  });

  test('GET /api/tasks should return all tasks', async () => {
    const response = await request(app).get('/api/tasks');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
