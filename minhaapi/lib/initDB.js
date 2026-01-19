// Arquivo = ./lib/initDb.js
import { openDB } from "./db";

export async function initDb() {
const db = await openDB();

await db.exec(`
    CREATE TABLE IF NOT EXISTS alunos(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      idade INTEGER
    )
  `);
}

