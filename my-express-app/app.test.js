const request = require('supertest');
const { expect } = require('chai');
const app = require('./app');

describe('GET /hello', () => {
  it('should return "Hello World!"', async () => {
    const res = await request(app).get('/hello');
    expect(res.text).to.equal('Hello World!');
  });
});
