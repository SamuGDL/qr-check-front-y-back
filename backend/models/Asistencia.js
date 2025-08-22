const mongoose = require("mongoose");

const asistenciaSchema = new mongoose.Schema({
  curp_usuario: { type: String, required: true },
  tipo: { type: String, required: true }, // 'entrada' o 'salida'
  hora_registro: { type: Date, default: Date.now },
});

const Asistencia = mongoose.model("Asistencia", asistenciaSchema);
module.exports = Asistencia;
