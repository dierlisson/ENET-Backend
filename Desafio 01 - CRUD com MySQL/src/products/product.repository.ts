import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../database/pool.js';
import type { ListProductsQuery, Product, ProductInput } from './product.schema.js';

type ProductRow = Product & RowDataPacket;

const columns = 'id, name, category, price, stock, created_at';

// O ORDER BY não aceita parâmetro (?), por isso só entram textos desta lista.
const orderBy = {
  price_asc: 'price ASC, id ASC',
  price_desc: 'price DESC, id ASC',
} as const;

export async function findAll({ page, limit, name, category, sort }: ListProductsQuery) {
  const conditions: string[] = [];
  const params: string[] = [];

  if (name) {
    conditions.push('name LIKE ?');
    params.push(`%${name.replace(/[\\%_]/g, '\\$&')}%`);
  }
  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const [rows] = await pool.query<ProductRow[]>(
    `SELECT ${columns} FROM products ${where} ORDER BY ${sort ? orderBy[sort] : 'id ASC'} LIMIT ? OFFSET ?`,
    [...params, limit, (page - 1) * limit],
  );
  const [count] = await pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM products ${where}`, params);

  return { rows, total: Number(count[0]?.total ?? 0) };
}

export async function findById(id: number): Promise<Product | undefined> {
  const [rows] = await pool.query<ProductRow[]>(`SELECT ${columns} FROM products WHERE id = ?`, [id]);
  return rows[0];
}

export async function create({ name, category, price, stock }: ProductInput): Promise<number> {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO products (name, category, price, stock) VALUES (?, ?, ?, ?)',
    [name, category, price, stock],
  );
  return result.insertId;
}

export async function update(id: number, { name, category, price, stock }: ProductInput): Promise<boolean> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE products SET name = ?, category = ?, price = ?, stock = ? WHERE id = ?',
    [name, category, price, stock, id],
  );
  return result.affectedRows > 0;
}

export async function remove(id: number): Promise<boolean> {
  const [result] = await pool.query<ResultSetHeader>('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
