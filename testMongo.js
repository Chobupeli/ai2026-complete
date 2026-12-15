require('dotenv').config();
const { MongoClient } = require('mongodb');

const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026';
const client = new MongoClient(mongoUrl);

async function main() {
  try {
    await client.connect();
    const res = await client.db().command({ ping: 1 });
    console.log('MongoDB отвечает:', res);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});