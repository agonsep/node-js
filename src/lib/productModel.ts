import db from './db';

export interface Product {
  id?: number;
  name: string;
  cost: number;
  currency?: string;
  rating?: string;
  manufacturer?: string;
  manufactured_in?: string;
  efficiency?: string;
  lifetime?: string;
  maintenance_cost?: number;
  footprint?: string;
  nevi_eligible?: boolean;
  documents?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateProductData {
  name: string;
  cost: number;
  currency?: string;
  rating?: string;
  manufacturer?: string;
  manufactured_in?: string;
  efficiency?: string;
  lifetime?: string;
  maintenance_cost?: number;
  footprint?: string;
  nevi_eligible?: boolean;
  documents?: string;
}

export interface UpdateProductData {
  name?: string;
  cost?: number;
  currency?: string;
  rating?: string;
  manufacturer?: string;
  manufactured_in?: string;
  efficiency?: string;
  lifetime?: string;
  maintenance_cost?: number;
  footprint?: string;
  nevi_eligible?: boolean;
  documents?: string;
}

export class ProductModel {
  private static insertProduct = db.prepare(`
    INSERT INTO products (name, cost, currency, rating, manufacturer, manufactured_in, efficiency, lifetime, maintenance_cost, footprint, nevi_eligible, documents) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  private static selectAllProducts = db.prepare(`
    SELECT * FROM products ORDER BY created_at DESC
  `);

  private static selectProductById = db.prepare(`
    SELECT * FROM products WHERE id = ?
  `);

  private static updateProduct = db.prepare(`
    UPDATE products 
    SET name = COALESCE(?, name), 
        cost = COALESCE(?, cost),
        currency = COALESCE(?, currency),
        rating = COALESCE(?, rating),
        manufacturer = COALESCE(?, manufacturer),
        manufactured_in = COALESCE(?, manufactured_in),
        efficiency = COALESCE(?, efficiency),
        lifetime = COALESCE(?, lifetime),
        maintenance_cost = COALESCE(?, maintenance_cost),
        footprint = COALESCE(?, footprint),
        nevi_eligible = COALESCE(?, nevi_eligible),
        documents = COALESCE(?, documents),
        updated_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `);

  private static deleteProduct = db.prepare(`
    DELETE FROM products WHERE id = ?
  `);

  static create(productData: CreateProductData): Product {
    const result = this.insertProduct.run(
      productData.name,
      productData.cost,
      productData.currency || 'US Dollars',
      productData.rating || null,
      productData.manufacturer || null,
      productData.manufactured_in || null,
      productData.efficiency || null,
      productData.lifetime || null,
      productData.maintenance_cost || null,
      productData.footprint || null,
      productData.nevi_eligible ? 1 : 0,
      productData.documents || null
    );
    const product = this.selectProductById.get(result.lastInsertRowid) as Product;
    return product;
  }

  static getAll(): Product[] {
    return this.selectAllProducts.all() as Product[];
  }

  static getById(id: number): Product | null {
    const product = this.selectProductById.get(id) as Product | undefined;
    return product || null;
  }

  static update(id: number, productData: UpdateProductData): Product | null {
    const changes = this.updateProduct.run(
      productData.name || null,
      productData.cost || null,
      productData.currency || null,
      productData.rating || null,
      productData.manufacturer || null,
      productData.manufactured_in || null,
      productData.efficiency || null,
      productData.lifetime || null,
      productData.maintenance_cost || null,
      productData.footprint || null,
      productData.nevi_eligible !== undefined ? (productData.nevi_eligible ? 1 : 0) : null,
      productData.documents || null,
      id
    );
    
    if (changes.changes === 0) {
      return null;
    }
    
    return this.getById(id);
  }

  static delete(id: number): boolean {
    const result = this.deleteProduct.run(id);
    return result.changes > 0;
  }
}