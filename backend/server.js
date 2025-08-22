// server.js

const express = require("express");
const cors = require("cors");
const connectDB = require("./bd"); // Asumiendo que tu archivo se llama db.js, no bd.js
const User = require("./models/User");
const Asistencia = require("./models/Asistencia");

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

connectDB();

// --- Rutas de la API ---

// 1. Ruta para crear un nuevo usuario
app.post("/api/usuarios", async (req, res) => {
  try {
    const { _id, nombre_completo, telefono, predio, tipo_usuario } = req.body;
    const newUser = new User({
      _id,
      nombre_completo,
      telefono,
      predio,
      tipo_usuario,
    });
    await newUser.save();
    res
      .status(201)
      .json({ message: "Usuario creado exitosamente", user: newUser });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al crear el usuario", error: error.message });
    console.error("SERVER ERROR (crear usuario):", error); // Mensaje de error más claro
  }
});

// 2. Ruta para registrar la asistencia
app.post("/api/asistencia", async (req, res) => {
  try {
    const { curp_usuario, tipo } = req.body;

    // Log para ver los datos que se reciben
    console.log("Datos recibidos:", { curp_usuario, tipo });

    // Verifica si el usuario existe antes de registrar la asistencia
    const userExists = await User.findById(curp_usuario);

    if (!userExists) {
      return res.status(404).json({ message: "Error: Usuario no encontrado" });
    }

    const newAsistencia = new Asistencia({ curp_usuario, tipo });
    await newAsistencia.save();
    res.status(201).json({
      message: "Registro de asistencia exitoso",
      asistencia: newAsistencia,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al registrar la asistencia",
      error: error.message,
    });
    console.error("SERVER ERROR (registrar asistencia):", error); // Mensaje de error más claro
  }
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor escuchando y listo.");
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
