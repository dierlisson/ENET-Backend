import { ObjectId, type WithId } from 'mongodb';
import { db } from '../config/database.js';
import type { CreateItemInput, ListQuery, UpdateItemInput } from './menu.schema.js';

type ItemDocument = CreateItemInput;

const collection = db.collection<ItemDocument>('menu_items');

function toItem({ _id, ...data }: WithId<ItemDocument>) {
  return { id: _id.toHexString(), ...data };
}

export const menuRepository = {
  async create(input: CreateItemInput) {
    const document = { ...input };
    const { insertedId } = await collection.insertOne(document);
    return toItem({ ...document, _id: insertedId });
  },

  async findAll(filter: ListQuery) {
    const documents = await collection.find(filter).sort({ category: 1, name: 1 }).toArray();
    return documents.map(toItem);
  },

  async findById(id: string) {
    const document = await collection.findOne({ _id: new ObjectId(id) });
    return document && toItem(document);
  },

  async update(id: string, input: UpdateItemInput) {
    const document = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: input },
      { returnDocument: 'after' },
    );
    return document && toItem(document);
  },

  async remove(id: string): Promise<boolean> {
    const { deletedCount } = await collection.deleteOne({ _id: new ObjectId(id) });
    return deletedCount === 1;
  },
};
