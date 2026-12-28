import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import { env } from '../src/config/env.js';

// Cria o banco e a tabela. Os produtos de exemplo só entram se a tabela estiver vazia.
const connection = await mysql.createConnection({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  multipleStatements: true,
});

const readSql = (file: string) => readFile(new URL(`../sql/${file}`, import.meta.url), 'utf8');

try {
  // DB_NAME é validado em env.ts (apenas letras, números e _).
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${env.DB_NAME}\``);
  await connection.changeUser({ database: env.DB_NAME });
  await connection.query(await readSql('schema.sql'));

  const [rows] = await connection.query<mysql.RowDataPacket[]>('SELECT COUNT(*) AS total FROM products');
  if (rows[0]?.total === 0) {
    await connection.query(await readSql('seed.sql'));
  }
  console.log(`Banco "${env.DB_NAME}" pronto.`);
} finally {
  await connection.end();
}
