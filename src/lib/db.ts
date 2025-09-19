import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Use environment variable for database path, fallback to local development path
const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'database.sqlite');

// Ensure the directory exists for the database file
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);

// Enable foreign key constraints
db.pragma('foreign_keys = ON');

// Create users table if it doesn't exist
const createUsersTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create products table if it doesn't exist
const createProductsTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    cost DECIMAL(10, 2) NOT NULL,
    currency TEXT DEFAULT 'US Dollars',
    rating TEXT,
    manufacturer TEXT,
    manufactured_in TEXT,
    efficiency TEXT,
    lifetime TEXT,
    maintenance_cost DECIMAL(10, 2),
    footprint TEXT,
    nevi_eligible BOOLEAN DEFAULT 0,
    documents TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

createUsersTable.run();
createProductsTable.run();

export default db;