require('dotenv').config();
const mongoose = require('mongoose');

const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026';

const probeSchema = new mongoose.Schema({
  name: String
});

probeSchema.methods.describe = function () {
  return 'AI topic: ' + this.name;
};

async function main() {
  try {
    await mongoose.connect(mongoUrl);
    const Probe = mongoose.model('Probe', probeSchema);
    const doc = await Probe.create({ name: 'Vision' });
    console.log(doc.describe());
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});