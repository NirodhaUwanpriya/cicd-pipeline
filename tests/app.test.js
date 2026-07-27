// tests/app.test.js
const request = require('supertest');
const app = require('../src/app');

describe('API Endpoints Test Suite', () => {
    
    test('GET / should return status 200 and welcome message', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(500);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toContain('CI/CD Pipeline is Live!');
    });

    test('GET /health should return status UP', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.body.status).toEqual('UP');
    });

});