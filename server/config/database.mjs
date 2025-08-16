import Database from "better-sqlite3";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import { seedUsers, seedCards } from '../data/data.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let db = null;

export function getDatabase() {
  return db;
}

export function initDatabase() {
  if (db) return db;

  const dbPath = process.env.DB_PATH || join(__dirname, '..', 'database', 'game.sqlite');

  // Ensure database directory exists
  const dbDir = dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  console.log('Initializing database...');

  db = new Database(dbPath);
  createTables();
  seedData();
  db.close();

  db = new Database(dbPath, { verbose: console.log });
  db.pragma('journal_mode = WAL');

  console.log('✅ Database initialization complete!');

  return db;
}

function createTables() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);


  // Cards table
  db.exec(`
    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      image TEXT NOT NULL,
      misery_index REAL UNIQUE NOT NULL
    )
  `);

  // Games table
  db.exec(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      completed BOOLEAN DEFAULT FALSE,
      won BOOLEAN DEFAULT FALSE,
      cards_collected INTEGER DEFAULT 0,
      mistakes INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // Game cards table
  db.exec(`
    CREATE TABLE IF NOT EXISTS game_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER,
      card_id INTEGER,
      round_number INTEGER,
      won BOOLEAN DEFAULT FALSE,
      initial_card BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (game_id) REFERENCES games (id),
      FOREIGN KEY (card_id) REFERENCES cards (id)
    )
  `);
}

async function seedData() {
  try {
    const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
    const cardCount = db.prepare('SELECT COUNT(*) as count FROM cards').get().count;

    if (userCount === 0) {
      console.log('Seeding users...');
      await seedUsersData();
    }

    if (cardCount === 0) {
      console.log('Seeding cards...');
      await seedCardsData();
    }
  } catch (error) {
    console.error('❌ Database seeding error:', error);
  }
}

async function seedUsersData() {
  const users = await seedUsers();
  const insertUser = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');

  const insertMany = db.transaction((users) => {
    users.forEach(user => {
      insertUser.run(user.username, user.password);
    });
  });

  insertMany(users);
}

async function seedCardsData() {
  const cards = seedCards();
  const insertCard = db.prepare('INSERT INTO cards (name, image, misery_index) VALUES (?, ?, ?)');

  const insertMany = db.transaction((cards) => {
    cards.forEach(card => {
      insertCard.run(card.name, card.image, card.misery_index);
    });
  });

  insertMany(cards);
}
