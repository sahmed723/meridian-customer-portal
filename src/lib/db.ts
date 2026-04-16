import sqlite3 from 'sqlite3';
import path from 'node:path';

const dbPath = path.join(process.cwd(), 'data', 'portal.db');
export const db = new sqlite3.Database(dbPath);

export function queryAll<T = unknown>(sql: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, (err, rows) => (err ? reject(err) : resolve(rows as T[])));
  });
}
