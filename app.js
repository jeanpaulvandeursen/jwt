import express from 'express';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';



dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('JWT_SECRET not set in .env');
  process.exit(1);
}

// Request logging middleware
app.use((req, res, next) => {
  const now = new Date().toISOString();
  res.on('finish', () => {
    const log = `[${now}] ${req.method} ${req.url} ${req.ip} ${res.statusCode}\n`;
    fs.appendFile('access.log', log, err => {
      if (err) console.error('Failed to write to access.log:', err);
    });
  });
  next();
});


// JWT authentication middleware
function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  }
  const token = authHeader.split(' ')[1];
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// Hardcoded user for authentication
const hardcodedUser = {
  username: 'user1',
  password: 'password123', // In production, use hashed passwords!
};

app.use(express.json());

// Serve static files from /public
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, 'public')));

// Login route to authenticate and generate JWT
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt:', req.body);
  console.log('Login attempt:', { username, password });
  if (username === hardcodedUser.username && password === hardcodedUser.password) {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid username or password' });
});



app.get('/hello', authenticateJWT, (req, res) => {
  res.send('hello world');
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
