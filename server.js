const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---------- گله‌ها ----------
app.get('/api/flocks', (req, res) => {
  res.json(db.prepare('SELECT * FROM flocks ORDER BY id DESC').all());
});

app.post('/api/flocks', (req, res) => {
  const { name, breed, start_date, initial_count } = req.body;
  const info = db.prepare(
    'INSERT INTO flocks (name, breed, start_date, initial_count) VALUES (?, ?, ?, ?)'
  ).run(name, breed, start_date, initial_count);
  res.json({ id: info.lastInsertRowid });
});

// ---------- ثبت روزانه ----------
app.get('/api/daily', (req, res) => {
  const flockId = req.query.flock_id;
  const rows = flockId
    ? db.prepare('SELECT * FROM daily_records WHERE flock_id = ? ORDER BY date DESC').all(flockId)
    : db.prepare('SELECT * FROM daily_records ORDER BY date DESC').all();
  res.json(rows);
});

app.post('/api/daily', (req, res) => {
  const { flock_id, date, alive_count, deaths, feed_kg, water_liters, temperature, eggs, notes } = req.body;
  const info = db.prepare(`
    INSERT INTO daily_records
    (flock_id, date, alive_count, deaths, feed_kg, water_liters, temperature, eggs, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(flock_id, date, alive_count, deaths, feed_kg, water_liters, temperature, eggs, notes);
  res.json({ id: info.lastInsertRowid });
});

// ---------- انبار ----------
app.get('/api/inventory', (req, res) => {
  res.json(db.prepare('SELECT * FROM inventory ORDER BY item_name').all());
});

app.post('/api/inventory', (req, res) => {
  const { item_name, category, quantity, unit } = req.body;
  const info = db.prepare(
    'INSERT INTO inventory (item_name, category, quantity, unit) VALUES (?, ?, ?, ?)'
  ).run(item_name, category, quantity, unit);
  res.json({ id: info.lastInsertRowid });
});

// ---------- آمار کلی ----------
app.get('/api/stats', (req, res) => {
  const totalFlocks = db.prepare('SELECT COUNT(*) AS c FROM flocks').get().c;
  const totalDeaths = db.prepare('SELECT COALESCE(SUM(deaths),0) AS s FROM daily_records').get().s;
  const totalFeed = db.prepare('SELECT COALESCE(SUM(feed_kg),0) AS s FROM daily_records').get().s;
  const totalEggs = db.prepare('SELECT COALESCE(SUM(eggs),0) AS s FROM daily_records').get().s;
  res.json({ totalFlocks, totalDeaths, totalFeed, totalEggs });
});

app.listen(PORT, () => {
  console.log(`سرور در حال اجراست: http://localhost:${PORT}`);
});