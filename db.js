const Database = require('better-sqlite3');
const db = new Database('database.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS flocks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    breed TEXT,
    start_date TEXT,
    initial_count INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS daily_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flock_id INTEGER,
    date TEXT NOT NULL,
    alive_count INTEGER,
    deaths INTEGER DEFAULT 0,
    feed_kg REAL DEFAULT 0,
    water_liters REAL DEFAULT 0,
    temperature REAL,
    eggs INTEGER DEFAULT 0,
    notes TEXT,
    FOREIGN KEY (flock_id) REFERENCES flocks(id)
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_name TEXT NOT NULL,
    category TEXT,
    quantity REAL DEFAULT 0,
    unit TEXT,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;
