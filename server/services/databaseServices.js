const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db;
async function openDb() {
   return open({
    filename: './database.sqlite',
    driver: sqlite3.Database
   })
}

async function initializeDatabase() {
    db = await openDb();
    console.log("Connected to SQLite database.");

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user'
        )
    `);
    console.log("Database initialized.");
}

function getDb() {
    if (!db) {
        throw new Error("Database not initialized. Call initializeDatabase() first.");
    }
    return db;
}

module.exports = {
    initializeDatabase,
    getDb
};
