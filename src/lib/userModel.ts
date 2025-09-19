import db from './db';

export interface User {
  id?: number;
  name: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateUserData {
  name: string;
  email: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
}

export class UserModel {
  private static insertUser = db.prepare(`
    INSERT INTO users (name, email) 
    VALUES (?, ?)
  `);

  private static selectAllUsers = db.prepare(`
    SELECT * FROM users ORDER BY created_at DESC
  `);

  private static selectUserById = db.prepare(`
    SELECT * FROM users WHERE id = ?
  `);

  private static updateUser = db.prepare(`
    UPDATE users 
    SET name = COALESCE(?, name), 
        email = COALESCE(?, email), 
        updated_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `);

  private static deleteUser = db.prepare(`
    DELETE FROM users WHERE id = ?
  `);

  static create(userData: CreateUserData): User {
    const result = this.insertUser.run(userData.name, userData.email);
    const user = this.selectUserById.get(result.lastInsertRowid) as User;
    return user;
  }

  static getAll(): User[] {
    return this.selectAllUsers.all() as User[];
  }

  static getById(id: number): User | null {
    const user = this.selectUserById.get(id) as User | undefined;
    return user || null;
  }

  static update(id: number, userData: UpdateUserData): User | null {
    const changes = this.updateUser.run(
      userData.name || null,
      userData.email || null,
      id
    );
    
    if (changes.changes === 0) {
      return null;
    }
    
    return this.getById(id);
  }

  static delete(id: number): boolean {
    const result = this.deleteUser.run(id);
    return result.changes > 0;
  }
}