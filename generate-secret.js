// generate-secret.js
import { randomBytes } from 'crypto';
import fs from 'fs';
const { writeFileSync, existsSync, appendFileSync, readFileSync } = fs;

const secret = randomBytes(64).toString('hex');
const envLine = `JWT_SECRET=${secret}`;
const envPath = '.env';

if (existsSync(envPath)) {
  // If .env exists, append or update JWT_SECRET
  const envContent = readFileSync(envPath, 'utf8');
  if (/^JWT_SECRET=/m.test(envContent)) {
    // Replace existing JWT_SECRET
    const updated = envContent.replace(/^JWT_SECRET=.*/m, envLine);
    writeFileSync(envPath, updated);
  } else {
    appendFileSync(envPath, `\n${envLine}`);
  }
} else {
  writeFileSync(envPath, `${envLine}\n`);
}

console.log('JWT secret generated and stored in .env');
