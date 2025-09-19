const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Production database setup script for Railway
console.log('Setting up production database...');

// Use the same path logic as the main app
const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'database.sqlite');
console.log('Database path:', dbPath);

// Ensure the directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log('Created database directory:', dbDir);
}

const db = new Database(dbPath);

// Enable foreign key constraints
db.pragma('foreign_keys = ON');

// Create users table
const createUsersTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create products table with EV charger fields
const createProductsTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    cost REAL NOT NULL,
    currency TEXT DEFAULT 'USD',
    rating REAL,
    manufacturer TEXT,
    manufactured_in TEXT,
    efficiency REAL,
    lifetime INTEGER,
    maintenance_cost REAL,
    footprint TEXT,
    nevi_eligible BOOLEAN DEFAULT 0,
    documents TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

try {
  // Execute table creation
  createUsersTable.run();
  createProductsTable.run();
  
  console.log('✅ Database tables created successfully');
  
  // Check if we should seed with sample data
  const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
  
  if (productCount.count === 0) {
    console.log('🌱 Seeding database with sample data...');
    
    // Add a few sample EV charger products
    const insertProduct = db.prepare(`
      INSERT INTO products (
        name, cost, currency, rating, manufacturer, manufactured_in, 
        efficiency, lifetime, maintenance_cost, footprint, nevi_eligible, documents
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    const sampleProducts = [
      {
        name: "CT4013-GW1 Wall Mount Unit",
        cost: 6123,
        currency: "USD",
        rating: 7.2,
        manufacturer: "ChargePoint",
        manufactured_in: "United States",
        efficiency: null,
        lifetime: null,
        maintenance_cost: null,
        footprint: null,
        nevi_eligible: false,
        documents: null
      },
      {
        name: "100kW DC Fast Charger - Dual Ports",
        cost: 51913,
        currency: "USD",
        rating: 50,
        manufacturer: "BTC POWER",
        manufactured_in: "United States",
        efficiency: 92,
        lifetime: null,
        maintenance_cost: null,
        footprint: null,
        nevi_eligible: false,
        documents: null
      },
      {
        name: "TERRA 54 - T54HV C",
        cost: 42876,
        currency: "USD",
        rating: 50,
        manufacturer: "ABB",
        manufactured_in: "United States",
        efficiency: 95,
        lifetime: null,
        maintenance_cost: null,
        footprint: null,
        nevi_eligible: false,
        documents: null
      }
    ];
    
    for (const product of sampleProducts) {
      insertProduct.run(
        product.name,
        product.cost,
        product.currency,
        product.rating,
        product.manufacturer,
        product.manufactured_in,
        product.efficiency,
        product.lifetime,
        product.maintenance_cost,
        product.footprint,
        product.nevi_eligible ? 1 : 0,
        product.documents
      );
    }
    
    console.log(`✅ Seeded ${sampleProducts.length} sample products`);
  } else {
    console.log(`ℹ️ Database already contains ${productCount.count} products`);
  }
  
} catch (error) {
  console.error('❌ Error setting up database:', error);
  process.exit(1);
} finally {
  db.close();
  console.log('🎉 Database setup complete!');
}