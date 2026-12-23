const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('render.com')
    ? { rejectUnauthorized: false }
    : false
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      password VARCHAR(100) NOT NULL,
      name VARCHAR(100) NOT NULL,
      role VARCHAR(20) NOT NULL,
      trust_score INT DEFAULT 100
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      applicant VARCHAR(100) NOT NULL,
      role VARCHAR(20) NOT NULL,
      room VARCHAR(100) NOT NULL,
      booking_date VARCHAR(20) NOT NULL,
      time_slot VARCHAR(30) NOT NULL,
      pax INT DEFAULT 20,
      purpose VARCHAR(150) DEFAULT 'Lecture / Class Session',
      status VARCHAR(20) DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS feedbacks (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      room VARCHAR(100) NOT NULL,
      issue TEXT NOT NULL,
      status VARCHAR(20) DEFAULT 'Open',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS chat_logs (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      message TEXT NOT NULL,
      reply TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default accounts
  await pool.query(`
    INSERT INTO users (username, password, name, role, trust_score) VALUES
      ('alice', '123456', 'Alice', 'Student', 100),
      ('bob', '123456', 'Bob', 'Lecturer', 100),
      ('admin', 'admin123', 'Executive Admin', 'Admin', 100)
    ON CONFLICT (username) DO NOTHING;
  `);

  // Seed sample bookings if empty
  const { rows } = await pool.query('SELECT COUNT(*)::int AS cnt FROM bookings');
  if (rows[0].cnt === 0) {
    await pool.query(`
      INSERT INTO bookings (applicant, role, room, booking_date, time_slot, pax, purpose, status) VALUES
      ('Alice', 'Student', 'Lecture Room A', '22/12/2026', '09:00-10:30', 20, 'Lecture / Class Session', 'Approved'),
      ('Bob', 'Lecturer', 'Computer Lab', '22/12/2026', '11:00-12:30', 25, 'Lab & Programming Practice', 'Pending'),
      ('Janyce', 'Student', 'Multipurpose Hall', '23/12/2026', '13:00-14:00', 25, 'Lecture / Class Session', 'Approved');
    `);
  }
  console.log('Database initialized.');
}

// Auth API
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const { rows } = await pool.query(
      'SELECT username, name, role, trust_score FROM users WHERE LOWER(username)=LOWER($1) AND password=$2',
      [username, password]
    );
    if (!rows.length) return res.status(401).json({ error: 'Invalid Account ID or Password' });
    res.json({ user: rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/register', async (req, res) => {
  try {
    const { username, password, name, role } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Required fields missing' });
    const { rows } = await pool.query(
      'INSERT INTO users (username, password, name, role) VALUES ($1,$2,$3,$4) RETURNING username, name, role, trust_score',
      [username, password, name || username, role || 'Student']
    );
    res.json({ user: rows[0] });
  } catch (e) { res.status(400).json({ error: 'Account ID already exists' }); }
});

// Registered Users API (For Admin)
app.get('/api/users', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, username, name, role, trust_score FROM users ORDER BY id ASC'
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Bookings API
app.get('/api/bookings', async (req, res) => {
  try {
    const { q, status } = req.query;
    let sql = 'SELECT * FROM bookings WHERE 1=1';
    const params = [];
    if (status && status !== 'All Status') {
      params.push(status);
      sql += ` AND status = $${params.length}`;
    }
    if (q) {
      params.push(`%${q}%`);
      sql += ` AND (applicant ILIKE $${params.length} OR room ILIKE $${params.length} OR purpose ILIKE $${params.length})`;
    }
    sql += ' ORDER BY id ASC';
    const { rows } = await pool.query(sql, params);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { applicant, role, room, booking_date, time_slot, pax, purpose } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO bookings (applicant, role, room, booking_date, time_slot, pax, purpose, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'Pending') RETURNING *`,
      [applicant, role || 'Student', room, booking_date, time_slot, Number(pax) || 20, purpose || 'Lecture / Class Session']
    );
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.patch('/api/bookings/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const { rows } = await pool.query('UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *', [status, req.params.id]);
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM bookings WHERE id=$1', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Feedback & Repair Records API
app.get('/api/feedbacks', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM feedbacks ORDER BY id DESC');
  res.json(rows);
});
app.post('/api/feedbacks', async (req, res) => {
  const { username, room, issue } = req.body;
  const { rows } = await pool.query('INSERT INTO feedbacks (username, room, issue) VALUES ($1,$2,$3) RETURNING *', [username, room, issue]);
  res.json(rows[0]);
});
app.patch('/api/feedbacks/:id', async (req, res) => {
  const { rows } = await pool.query("UPDATE feedbacks SET status='Resolved' WHERE id=$1 RETURNING *", [req.params.id]);
  res.json(rows[0]);
});

// AI Chat & Concierge API
app.get('/api/chats', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM chat_logs ORDER BY id ASC');
  res.json(rows);
});
app.post('/api/chat', async (req, res) => {
  try {
    const { username, role, message } = req.body;
    const msg = String(message || '');
    let room = 'Lecture Room A';
    if (/电脑|computer|lab/i.test(msg)) room = 'Computer Lab';
    else if (/hall|礼堂|multipurpose/i.test(msg)) room = 'Multipurpose Hall';
    else if (/discuss|讨论/i.test(msg)) room = 'Discussion Room';
    else if (/room\s*b|b教室/i.test(msg)) room = 'Lecture Room B';

    const timeMatch = msg.match(/(\d{1,2}:\d{2})\s*(?:到|-|to|~)\s*(\d{1,2}:\d{2})/i);
    const paxMatch = msg.match(/(\d{1,3})\s*(?:人|个人|pax)/i);
    let reply = '';

    if (timeMatch || /订|book|reserve/i.test(msg)) {
      const slot = timeMatch ? `${timeMatch[1]}-${timeMatch[2]}` : '11:00-12:30';
      const pax = paxMatch ? Number(paxMatch[1]) : 20;
      const today = new Date();
      const dateStr = `${String(today.getDate()).padStart(2,'0')}/${String(today.getMonth()+1).padStart(2,'0')}/${today.getFullYear()}`;
      const { rows } = await pool.query(
        `INSERT INTO bookings (applicant, role, room, booking_date, time_slot, pax, purpose, status)
         VALUES ($1,$2,$3,$4,$5,$6,'AI Concierge Booking','Pending') RETURNING *`,
        [username, role || 'Student', room, dateStr, slot, pax]
      );
      reply = `已提交预订 #${rows[0].id}（${room} | ${slot} | ${pax}人）给 Admin 审批，状态为 Pending。`;
    } else {
      reply = `你好 ${username}！你可以直接对我说：“我要订电脑室今天 11:00 到 12:30 25个人”，我会自动为你提交预订。`;
    }

    await pool.query('INSERT INTO chat_logs (username, message, reply) VALUES ($1,$2,$3)', [username, msg, reply]);
    res.json({ reply });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
initDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => console.error('DB Init Failed:', err));
