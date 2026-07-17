const http = require('http');

const BASE = 'http://127.0.0.1:3000';

const tests = [
  { method: 'GET', path: '/', expected: { message: 'My Week 2 API!' }, desc: 'GET /' },
  { method: 'POST', path: '/user', body: { name: 'John', email: 'john@example.com' }, expected: { message: 'Hello, John!' }, desc: 'POST /user (valid)' },
  { method: 'POST', path: '/user', body: { name: 'John' }, expected: { error: 'Name and email fields are required' }, desc: 'POST /user (missing email)', status: 400 },
  { method: 'POST', path: '/user', body: { email: 'john@example.com' }, expected: { error: 'Name and email fields are required' }, desc: 'POST /user (missing name)', status: 400 },
  { method: 'POST', path: '/user', body: {}, expected: { error: 'Name and email fields are required' }, desc: 'POST /user (empty body)', status: 400 },
  { method: 'GET', path: '/user/42', expected: { message: 'User 42 profile' }, desc: 'GET /user/42' },
];

let passed = 0;
let failed = 0;

function runTest(i) {
  if (i >= tests.length) {
    console.log(`\nResults: ${passed} passed, ${failed} failed`);
    process.exit(failed > 0 ? 1 : 0);
    return;
  }
  const t = tests[i];
  const opts = { hostname: '127.0.0.1', port: 3000, path: t.path, method: t.method, headers: { 'Content-Type': 'application/json' } };
  const req = http.request(opts, (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
      const body = JSON.parse(data);
      const expectedStatus = t.status || 200;
      const statusOk = res.statusCode === expectedStatus;
      const bodyOk = JSON.stringify(body) === JSON.stringify(t.expected);
      if (statusOk && bodyOk) {
        console.log(`  PASS: ${t.desc}`);
        passed++;
      } else {
        console.log(`  FAIL: ${t.desc} (status=${res.statusCode} expected=${expectedStatus}, body=${JSON.stringify(body)} expected=${JSON.stringify(t.expected)})`);
        failed++;
      }
      runTest(i + 1);
    });
  });
  req.on('error', (e) => {
    console.log(`  FAIL: ${t.desc} (${e.message})`);
    failed++;
    runTest(i + 1);
  });
  if (t.body) req.write(JSON.stringify(t.body));
  req.end();
}

runTest(0);
