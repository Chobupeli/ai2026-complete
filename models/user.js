const mongoose = require('mongoose');
const crypto = require('node:crypto');
const schema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  hashedPassword: {
    type: String,
    required: true
  },
  salt: {
    type: String,
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  }
});
schema.methods.setPassword = function(password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hashedPassword = crypto.scryptSync(password, this.salt, 64).toString('hex');
};
schema.methods.checkPassword = function(password) {
  const hash = crypto.scryptSync(password, this.salt, 64);
  const stored = Buffer.from(this.hashedPassword, 'hex');
  return hash.length === stored.length && crypto.timingSafeEqual(hash, stored);
};
module.exports = mongoose.model('User', schema);
