import express from 'express';
import cors from 'cors';
import { createClient } from '@libsql/client';
import speakeasy from 'speakeasy';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:local.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Admin Configuration
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || bcrypt.hashSync('admin123', 10);
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';
// In production, this should be stored securely per-user. For single-admin, an env var works.
const ADMIN_TOTP_SECRET = process.env.ADMIN_TOTP_SECRET || speakeasy.generateSecret({ length: 20 }).base32;

// Initialize local DB if needed (only runs on first boot locally if using SQLite)
const initDB = async () => {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        client_name TEXT NOT NULL,
        email TEXT NOT NULL,
        date TEXT NOT NULL
      )
    `);

    // Seed some data if empty
    const { rows } = await db.execute('SELECT COUNT(*) as count FROM appointments');
    if (rows[0].count === 0) {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      await db.execute({
        sql: 'INSERT INTO appointments (client_name, email, date) VALUES (?, ?, ?)',
        args: ['Max Mustermann', 'max@example.com', today.toISOString()]
      });
      await db.execute({
        sql: 'INSERT INTO appointments (client_name, email, date) VALUES (?, ?, ?)',
        args: ['Erika Musterfrau', 'erika@example.com', tomorrow.toISOString()]
      });
    }
  } catch (err) {
    console.error('DB Init Error:', err);
  }
};
initDB();

// --- Auth Middleware ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// --- Endpoints ---

// Login Endpoint (Password + TOTP)
app.post('/api/admin/login', async (req, res) => {
  const { password, totp } = req.body;

  if (!password || !totp) {
    return res.status(400).json({ error: 'Password and TOTP required' });
  }

  // 1. Verify Password
  const passwordMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
  if (!passwordMatch) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 2. Verify TOTP
  const totpValid = speakeasy.totp.verify({
    secret: ADMIN_TOTP_SECRET,
    encoding: 'base32',
    token: totp,
    window: 1 // allow 30 seconds drift
  });

  if (!totpValid) {
    return res.status(401).json({ error: 'Invalid 2FA code' });
  }

  // 3. Generate JWT
  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Get Appointments Endpoint (Protected)
app.get('/api/admin/appointments', authenticateToken, async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM appointments ORDER BY date ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

// Endpoint to view setup details for TOTP (For initial setup)
app.get('/api/admin/setup-2fa', (req, res) => {
  // Only use this once to get the secret into your authenticator app
  res.json({ secret: ADMIN_TOTP_SECRET });
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API Server running on port ${PORT}`);
});
