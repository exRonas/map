const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'literary-map.db');
const db = new Database(dbPath);

console.log("Clearing data...");

db.exec(`
  DELETE FROM authors;
  DELETE FROM works;
  DELETE FROM places;
  DELETE FROM author_works;
  DELETE FROM author_places;
  DELETE FROM place_works;
  DELETE FROM page_visits;
`);

console.log("Data cleared successfully.");
