const request = require('supertest');
const { app, server} = require('./server');

discribe('API Endpoints', ()=>{
    afterAll((done)=>{
        server.close(done);
    });

    test('GET / should return welcome message', async()=>{
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Hello from CI/CD Pipeline');
    });

    test('GET / should return healthy status', async()=>{
        const response = await request(app).get('/health');
        expect(response.statusCode).tobe(200);
        expect(response.body.status).tobe('healthy');
    });


});