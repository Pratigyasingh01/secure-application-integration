import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createDatabase } from '../src/db.js';

function setup() {
  const db = createDatabase();
  return { app: createApp({ db, clientOrigin: 'http://localhost:5173' }), db };
}

test('health endpoint responds successfully', async () => {
  const { app, db } = setup();
  const response = await request(app).get('/api/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
  db.close();
});

test('GET applications returns records and does not expose email or message', async () => {
  const { app, db } = setup();
  const response = await request(app).get('/api/applications');
  assert.equal(response.status, 200);
  assert.ok(response.body.items.length >= 1);
  assert.equal('email' in response.body.items[0], false);
  assert.equal('message' in response.body.items[0], false);
  db.close();
});

test('POST creates an application after validation', async () => {
  const { app, db } = setup();
  const response = await request(app).post('/api/applications').send({
    fullName: 'Aarav Sharma', email: 'aarav@example.com', role: 'Frontend Intern',
    message: 'I enjoy building accessible web applications.'
  });
  assert.equal(response.status, 201);
  assert.equal(response.body.item.fullName, 'Aarav Sharma');
  assert.equal(response.body.item.status, 'pending');
  db.close();
});

test('POST rejects invalid email and short message', async () => {
  const { app, db } = setup();
  const response = await request(app).post('/api/applications').send({
    fullName: 'Aarav Sharma', email: 'not-an-email', role: 'Intern', message: 'short'
  });
  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Validation failed.');
  assert.ok(response.body.errors.length >= 1);
  db.close();
});

test('GET rejects an unsupported status filter', async () => {
  const { app, db } = setup();
  const response = await request(app).get('/api/applications?status=anything');
  assert.equal(response.status, 400);
  db.close();
});

test('security headers are present', async () => {
  const { app, db } = setup();
  const response = await request(app).get('/api/health');
  assert.ok(response.headers['x-content-type-options']);
  assert.ok(response.headers['content-security-policy']);
  db.close();
});

test('CORS only allows configured frontend origin', async () => {
  const { app, db } = setup();
  const response = await request(app).get('/api/health').set('Origin', 'https://untrusted.example');
  assert.equal(response.headers['access-control-allow-origin'], undefined);
  db.close();
});
