require('dotenv').config();
const {
  MongoClient
} = require('mongodb');
const {
  data
} = require('./data');
const client = new MongoClient(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026');
async function main() {
  try {
    await client.connect();
    const collection = client.db().collection('topics');
    await collection.createIndex({
      nick: 1
    }, {
      unique: true
    });
    for (const topic of data) {
      await collection.updateOne({
        nick: topic.nick
      }, {
        $set: topic,
        $setOnInsert: {
          created: new Date()
        }
      }, {
        upsert: true
      });
    }
    console.log('AI topics:', await collection.countDocuments());
  } finally {
    await client.close();
  }
}
main().catch(e => {
  console.error(e.message);
  process.exitCode = 1;
});
