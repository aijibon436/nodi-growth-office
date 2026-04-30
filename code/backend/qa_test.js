const http = require('http');

async function runTests() {
  const fetch = globalThis.fetch;
  const baseUrl = 'http://localhost:3000/api';

  try {
    // 1. Create an initiative
    const res1 = await fetch(`${baseUrl}/initiatives`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test QA', description: 'desc', owner_id: 'usr_1' })
    });
    const data1 = await res1.json();
    const initId = data1.data.id;
    console.log('Created Initiative:', initId);

    // 2. Submit for approval
    const res2 = await fetch(`${baseUrl}/approvals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initiative_id: initId, submitter_id: 'usr_1' })
    });
    const data2 = await res2.json();
    console.log('Submitted for Approval:', data2.message);

    // 3. Try to edit (should be blocked)
    const res3 = await fetch(`${baseUrl}/initiatives/${initId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Hacked Title' })
    });
    const data3 = await res3.json();
    console.log('Edit while Pending Approval:', res3.status, data3);

    // 4. Try to change status via PATCH (might bypass lock)
    const res4 = await fetch(`${baseUrl}/initiatives/${initId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Approved' })
    });
    const data4 = await res4.json();
    console.log('PATCH Status while Pending Approval:', res4.status, data4);

    // 5. Submit for approval again (might create duplicate request)
    const res5 = await fetch(`${baseUrl}/approvals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initiative_id: initId, submitter_id: 'usr_2' })
    });
    const data5 = await res5.json();
    console.log('Submit Approval Again:', res5.status, data5);

    // 6. Create initiative bypassing approval
    const res6 = await fetch(`${baseUrl}/initiatives`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Hacked Init', status: 'Pending Approval', owner_id: 'usr_1' })
    });
    const data6 = await res6.json();
    console.log('Created Initiative with Pending Approval status:', res6.status, data6);
  } catch (err) {
    console.error('Test error:', err);
  }
}

// Start the server for testing
const { fork } = require('child_process');
const server = fork('src/server.js', [], { cwd: __dirname });

server.on('message', () => {}); // ignore

// wait a bit for server to start
setTimeout(async () => {
  await runTests();
  server.kill();
}, 2000);
