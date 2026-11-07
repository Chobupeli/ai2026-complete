require('dotenv').config();
const mongoose = require('mongoose');
async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026');
    const Probe = mongoose.model('Probe', new mongoose.Schema({
      name: String
    }));
    const p = await Probe.create({
      name: 'AI'
    });
    console.log(p.name);
  } finally {
    await mongoose.disconnect();
  }
}
main().catch(e => {
  console.error(e.message);
  process.exitCode = 1;
});
