require('dotenv').config();
const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String
});
schema.methods.describe = function() {
  return 'AI topic: ' + this.name;
};
async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026');
    const Probe = mongoose.model('Probe', schema);
    const p = await Probe.create({
      name: 'Vision'
    });
    console.log(p.describe());
  } finally {
    await mongoose.disconnect();
  }
}
main().catch(e => {
  console.error(e.message);
  process.exitCode = 1;
});
