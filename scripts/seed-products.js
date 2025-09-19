const Database = require('better-sqlite3');
const path = require('path');

// Connect to the database
const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath);

// EV Charger products from the user's list
const products = [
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
    name: "Express Plus Powerlink EXPP-PL102IK-2A1S1-2A1S1-FTA",
    cost: 21875,
    currency: "USD",
    rating: 200,
    manufacturer: "ChargePoint",
    manufactured_in: "United States",
    efficiency: 96,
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
  },
  {
    name: "TERRA 184 CJ UL",
    cost: 105422,
    currency: "USD",
    rating: 180,
    manufacturer: "ABB",
    manufactured_in: "United States",
    efficiency: 95,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "Express 250 CPE250C-62S-CCS1-200A-CHIP-PD",
    cost: 52284,
    currency: "USD",
    rating: 62.5,
    manufacturer: "ChargePoint",
    manufactured_in: "United States",
    efficiency: 95,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "CP6011B-50A-L5 5 Pedestal Mount - Single Port",
    cost: 6123,
    currency: "USD",
    rating: 12,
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
    name: "Flex 180 Single Column Port 3m DC Cable - (1) HE9821001-01-CCS (1) HE9820006-01-CSS",
    cost: 110000,
    currency: "USD",
    rating: 180,
    manufacturer: "Cummins",
    manufactured_in: "United States",
    efficiency: 96.2,
    lifetime: 15,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "100kW DC Fast Charger - Single Port",
    cost: 49790,
    currency: "USD",
    rating: 100,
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
    name: "Express 250 CPE250C-62S-CCS1-200A-CHD",
    cost: 49868,
    currency: "USD",
    rating: 125,
    manufacturer: "ChargePoint",
    manufactured_in: "United States",
    efficiency: 95,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "Express Plus Powerlink EXPP-PL102IB-5A1S1-2A1S1-MS",
    cost: 29820,
    currency: "USD",
    rating: 350,
    manufacturer: "ChargePoint",
    manufactured_in: "United States",
    efficiency: 96,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "Flex 180 Triple Column Port 7m DC Cable - (1) HE9821001-01-CCS (3) HE9820006-01-CSA",
    cost: 160000,
    currency: "USD",
    rating: 180,
    manufacturer: "Cummins",
    manufactured_in: "United States",
    efficiency: 96.2,
    lifetime: 15,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "IQ200A",
    cost: 4593,
    currency: "USD",
    rating: 19.2,
    manufacturer: "Wallbox",
    manufactured_in: "United States",
    efficiency: null,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "Express Plus Powerlink EXPP-PL102IA-5A1S1-2A1S1",
    cost: 22637,
    currency: "USD",
    rating: 350,
    manufacturer: "ChargePoint",
    manufactured_in: "United States",
    efficiency: 96,
    lifetime: null,
    maintenance_cost: null,
    footprint: null,
    nevi_eligible: false,
    documents: null
  },
  {
    name: "CP6023B-40A-L5 5 Wall Mount - Dual Ports",
    cost: 10645,
    currency: "USD",
    rating: 19.2,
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
    name: "CT4025-GW1 Bollard Unit",
    cost: 10036,
    currency: "USD",
    rating: 14.4,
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
    name: "TERRA 54 - T54HV CJ",
    cost: 46248,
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

// Insert products into the database
const insertProduct = db.prepare(`
  INSERT INTO products (
    name, cost, currency, rating, manufacturer, manufactured_in, 
    efficiency, lifetime, maintenance_cost, footprint, nevi_eligible, documents
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

console.log('Starting to seed products...');

try {
  db.exec('BEGIN TRANSACTION');
  
  for (const product of products) {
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
    console.log(`Added: ${product.name}`);
  }
  
  db.exec('COMMIT');
  console.log(`\nSuccessfully added ${products.length} EV charger products to the database!`);
  
} catch (error) {
  db.exec('ROLLBACK');
  console.error('Error seeding products:', error);
} finally {
  db.close();
}