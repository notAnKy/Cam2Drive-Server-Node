const mongoose = require('mongoose');

// Create User schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed password
  createdAt: { type: Date, default: Date.now },
  resetToken: { type: String }, // Field to store the reset token
  resetTokenExpiration: { type: Date }, // Field to store the reset token expiration time
});

const User = mongoose.model('User', userSchema);

module.exports = User;
