import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'snaplist.db');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS listings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  );
`);

export const createUser = (email, password) => {
  const hashedPassword = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)');
    const info = stmt.run(email, hashedPassword);
    return { id: info.lastInsertRowid, email };
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      throw new Error('Email already exists');
    }
    throw error;
  }
};

export const findUserByEmail = (email) => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email);
};

export const findUserById = (id) => {
  const stmt = db.prepare('SELECT id, email, created_at FROM users WHERE id = ?');
  return stmt.get(id);
};

export const createListing = (userId, title, content, imageUrl) => {
  const stmt = db.prepare('INSERT INTO listings (user_id, title, content, image_url) VALUES (?, ?, ?, ?)');
  const info = stmt.run(userId, title, JSON.stringify(content), imageUrl);
  return { id: info.lastInsertRowid, userId, title, content, imageUrl };
};

export const getListingsByUser = (userId) => {
  const stmt = db.prepare('SELECT * FROM listings WHERE user_id = ? ORDER BY created_at DESC');
  const listings = stmt.all(userId);
  return listings.map(l => ({ ...l, content: JSON.parse(l.content) }));
};

export { bcrypt };
export default db;
