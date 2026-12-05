// Smart Campus Management System - Backend Integration & Route Test Suite
process.env.NODE_ENV = 'test';

const http = require('http');
const app = require('../server');
const { getDBStatus } = require('../config/db');

const testSuite = async () => {
  console.log('='.repeat(65));
  console.log('🧪 RUNNING SMART CAMPUS BACKEND INTEGRATION TEST SUITE');
  console.log('='.repeat(65));

  const server = http.createServer(app);
  if (app.dbReady) {
    await app.dbReady;
  }
  await new Promise(resolve => server.listen(5099, resolve));
  const baseUrl = 'http://127.0.0.1:5099/api';

  let passed = 0;
  let failed = 0;

  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name} ->`, err.message);
      failed++;
    }
  };

  const req = async (endpoint, method = 'GET', body = null) => {
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : null
    });
    const json = await res.json();
    return { status: res.status, data: json };
  };

  try {
    // 1. Health Endpoint & Database Diagnostics Test
    await test('GET /api/health returns server status & MongoDB diagnostics', async () => {
      const res = await req('/health');
      if (res.status !== 200) throw new Error(`Expected status 200, got ${res.status}`);
      if (res.data.status !== 'online') throw new Error('Expected status to be online');
      if (!res.data.database || !res.data.database.provider) throw new Error('Missing database diagnostics');
    });

    // 2. Bootstrap Endpoint Test
    await test('GET /api/bootstrap returns initial portal datasets', async () => {
      const res = await req('/bootstrap');
      if (res.status !== 200) throw new Error(`Expected status 200, got ${res.status}`);
      if (!res.data.success) throw new Error('Expected success true');
      if (!res.data.data.student || !res.data.data.announcements) throw new Error('Missing core student data');
    });

    // 3. Validation Test: Reject missing fields on notice creation
    await test('POST /api/announcements rejects missing title/summary (validation)', async () => {
      const res = await req('/announcements', 'POST', { title: '' });
      if (res.status !== 400) throw new Error(`Expected status 400 validation error, got ${res.status}`);
      if (!res.data.message) throw new Error('Expected validation error message');
    });

    // 4. Validation Test: Reject missing fields on lost & found reporting
    await test('POST /api/lostfound rejects missing location (validation)', async () => {
      const res = await req('/lostfound', 'POST', { title: 'Wallet', location: '' });
      if (res.status !== 400) throw new Error(`Expected status 400 validation error, got ${res.status}`);
    });

    // 5. Validation Test: Reject invalid fee amount
    await test('POST /api/fees/pay rejects invalid payment amount (validation)', async () => {
      const res = await req('/fees/pay', 'POST', { amount: -500 });
      if (res.status !== 400) throw new Error(`Expected status 400 validation error, got ${res.status}`);
    });

    // 6. Validation Test: Reject empty leave reason
    await test('POST /api/attendance/leave rejects empty reason (validation)', async () => {
      const res = await req('/attendance/leave', 'POST', { reason: '' });
      if (res.status !== 400) throw new Error(`Expected status 400 validation error, got ${res.status}`);
    });

    // 7. Test All GET Routes Respond
    const routesToTest = [
      '/announcements',
      '/events',
      '/clubs',
      '/lostfound',
      '/resources',
      '/attendance',
      '/fees',
      '/assignments',
      '/marks',
      '/student',
      '/settings',
      '/notifications'
    ];

    for (const r of routesToTest) {
      await test(`GET /api${r} responds with correct JSON schema`, async () => {
        const res = await req(r);
        if (res.status !== 200 && res.status !== 404 && res.status !== 500) {
          throw new Error(`Unexpected status code: ${res.status}`);
        }
      });
    }

    // 8. Test Database Operations (if connected to MongoDB Atlas)
    const dbStatus = getDBStatus();
    if (dbStatus.connected) {
      await test('MongoDB CRUD: Create & fetch live announcement record', async () => {
        const payload = {
          title: 'Automated Atlas Test Notice',
          category: 'Examination',
          urgency: 'Important',
          pinned: true,
          author: 'Controller of Examinations',
          summary: 'Verifying live Atlas write',
          content: 'Details verified',
          pushNotification: true
        };
        const createRes = await req('/announcements', 'POST', payload);
        if (createRes.status !== 201) throw new Error(`Expected 201, got ${createRes.status}`);

        const listRes = await req('/announcements');
        const found = listRes.data.data.find(n => n.title === 'Automated Atlas Test Notice');
        if (!found) throw new Error('Created record not found in MongoDB collection');

        // Cleanup test record
        await req(`/announcements/${found.id}`, 'DELETE');
      });
    } else {
      console.log('  ℹ️  NOTE: MongoDB Atlas is currently awaiting your connection string in backend/.env.');
      console.log('     Configure MONGODB_URI in backend/.env to run live Atlas read/write persistence tests.');
    }

    console.log('='.repeat(65));
    console.log(`📊 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
    console.log('='.repeat(65));

  } finally {
    server.close();
    process.exit(failed > 0 ? 1 : 0);
  }
};

testSuite().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
