import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'http://localhost:3000/api';
let cookie = '';

async function runTests() {
    console.log('🚀 Starting API E2E Tests...\n');

    const testUser = {
        email: `test-${Date.now()}@example.com`,
        password: 'password123'
    };

    // 1. Register User
    console.log(`[1] Registering user: ${testUser.email}`);
    let res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testUser)
    });
    let data = await res.json();
    console.log('Response:', data);

    // Extract cookie
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) {
        cookie = setCookie.split(';')[0];
    } else {
        console.log('⚠️ Warning: No cookie received on register. Trying login...');
    }

    // 2. Login User (just to be sure we have the cookie)
    console.log(`\n[2] Logging in`);
    res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testUser)
    });
    data = await res.json();
    console.log('Response:', data);
    const loginCookie = res.headers.get('set-cookie');
    if (loginCookie) cookie = loginCookie.split(';')[0];

    if (!cookie) {
        console.error('❌ Failed to get JWT cookie. Exiting.');
        return;
    }

    // 3. Request Upload URL
    console.log(`\n[3] Requesting Upload URL for 'test-image.png'`);
    res = await fetch(`${BASE_URL}/files/upload-url`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Cookie': cookie
        },
        body: JSON.stringify({
            fileName: 'test-image.png',
            fileType: 'image/png'
        })
    });
    data = await res.json();
    console.log('Response:', data);

    if (!data.success) return console.error('❌ Failed to get upload URL');

    const { uploadUrl, fileKey } = data.data;

    // 4. Upload directly to S3 (Simulating the React client)
    console.log(`\n[4] Uploading a dummy file directly to S3...`);
    // Create a dummy 1MB Buffer
    const dummyFile = Buffer.alloc(1024 * 1024, 'a');

    try {
        const s3Res = await fetch(uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'image/png' },
            body: dummyFile
        });
        console.log('S3 Upload Status:', s3Res.status, s3Res.statusText);
        if (!s3Res.ok) throw new Error('S3 Upload Failed');
    } catch (err) {
        console.error('❌ Cannot upload to S3. Check your AWS credentials and bucket CORS policies in .env');
        return;
    }

    // 5. Confirm Upload to Backend
    console.log(`\n[5] Confirming upload with backend...`);
    res = await fetch(`${BASE_URL}/files/confirm`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Cookie': cookie
        },
        body: JSON.stringify({
            fileKey,
            fileName: 'test-image.png',
            size: dummyFile.length
        })
    });
    data = await res.json();
    console.log('Response:', data);
    if (!data.success) return;
    const fileId = data.data._id;

    // 6. Get Download URL
    console.log(`\n[6] Requesting Download URL for file ID: ${fileId}`);
    res = await fetch(`${BASE_URL}/files/${fileId}/url`, {
        headers: { 'Cookie': cookie }
    });
    data = await res.json();
    console.log('Response:', data);
    if (data.success) {
        console.log('\n✅ SUCCESS! You can view your file temporarily at:');
        console.log(data.data.url);
    }

    // 7. List Files
    console.log(`\n[7] Listing all user files`);
    res = await fetch(`${BASE_URL}/files`, {
        headers: { 'Cookie': cookie }
    });
    data = await res.json();
    console.log('Response:', data);

    console.log('\n🎉 End-to-end test completed successfully!');
}

runTests().catch(console.error);
