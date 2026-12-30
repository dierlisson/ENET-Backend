import { MongoClient } from 'mongodb';
import { env } from './env.js';

export const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

export const db = client.db(env.MONGODB_DB);

export async function isDatabaseUp(): Promise<boolean> {
  try {
    await db.command({ ping: 1 });
    return true;
  } catch {
    return false;
  }
}
