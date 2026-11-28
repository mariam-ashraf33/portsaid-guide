// db.js - MongoDB data layer (MONGO_URI on Vercel; mongodb-memory-server for local dev)
const { MongoClient } = require('mongodb');

let client = null;
let db = null;
let memoryServer = null;

async function getDb() {
  if (db) return db;
  let uri = process.env.MONGO_URI;
  if (!uri) {
    // local development fallback: in-memory Mongo
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri('portsaid_guide');
  }
  client = new MongoClient(uri);
  await client.connect();
  db = client.db('portsaid_guide');
  await ensureIndexes(db);
  return db;
}

async function ensureIndexes(d) {
  await d.collection('users').createIndex({ username: 1 }, { unique: true });
  await d.collection('sessions').createIndex({ token: 1 }, { unique: true });
  await d.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await d.collection('places').createIndex({ id: 1 }, { unique: true });
  await d.collection('trips').createIndex({ id: 1 }, { unique: true });
  await d.collection('offers').createIndex({ id: 1 }, { unique: true });
  await d.collection('history').createIndex({ id: 1 }, { unique: true });
  await d.collection('place_images').createIndex({ id: 1 }, { unique: true });
}

// incrementing numeric ids keep frontend URLs/handlers simple
async function nextId(d, name) {
  const r = await d.collection('counters').findOneAndUpdate(
    { _id: name },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' }
  );
  return r.seq;
}

module.exports = { getDb, nextId };
