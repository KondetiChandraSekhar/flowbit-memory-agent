const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

export const dbPromise = (async () => {
  const db = await open({
    filename: "memory.db",
    driver: sqlite3.Database
  });

  // Create tables if they do not exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS vendor_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      vendor TEXT,
      pattern TEXT,
      normalizedField TEXT,
      confidence REAL,
      usageCount INTEGER
    );

    CREATE TABLE IF NOT EXISTS correction_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      issue TEXT,
      correction TEXT,
      confidence REAL,
      count INTEGER
    );

    CREATE TABLE IF NOT EXISTS resolution_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceId TEXT,
      decision TEXT,
      impact REAL
    );
  `);

  return db;
})();
