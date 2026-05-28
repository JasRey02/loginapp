const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,  
  email: { type: String, unique: true },
  password: String,
  edad: Number,
  role: { type: String, default: 'user' } // Agregamos un campo de rol con valor por defecto 'user'
});

module.exports = mongoose.model('User', UserSchema);
