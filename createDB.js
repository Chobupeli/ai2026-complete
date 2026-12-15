require('dotenv').config();
const { MongoClient } = require('mongodb');
const { data } = require('./data');

const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026';
const client = new MongoClient(mongoUrl);

async function seedTopics() {
  try {
    await client.connect();
    const collection = client.db().collection('topics');
    await collection.createIndex({ nick: 1 }, { unique: true });

    for (const topic of data) {
      await collection.updateOne(
        { nick: topic.nick },
        {
          $set: topic,
          $setOnInsert: { created: new Date() }
        },
        { upsert: true }
      );
    }

    const total = await collection.countDocuments();
    console.log('AI topics:', total);
  } finally {
    await client.close();
  }
}

seedTopics().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});