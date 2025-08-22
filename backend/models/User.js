const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // La CURP como _id
  nombre_completo: { type: String, required: true },
  telefono: String,
  predio: String,
  tipo_usuario: String,
});

const User = mongoose.model("User", userSchema);
module.exports = User;
