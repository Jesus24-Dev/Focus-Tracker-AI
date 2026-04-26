import sqlite from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, "../database/focus.db");

const db = new sqlite.DatabaseSync(dbPath);

db.exec(`CREATE TABLE IF NOT EXISTS focus_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_type TEXT NOT NULL,
        user TEXT NOT NULL,
        duration INTEGER NOT NULL,
        app TEXT NOT NULL,
        category TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

db.exec(`CREATE TABLE IF NOT EXISTS webhook_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        raw_payload TEXT NOT NULL,
        signature TEXT NOT NULL,
        status TEXT NOT NULL,
        error_message TEXT ,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `)

export {db};