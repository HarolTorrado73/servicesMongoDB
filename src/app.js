const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

dotenv.config();

const app = express();
app.use(express.json());
const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

if (!mongoUri) {
  console.error('Falta configurar MONGO_URI o MONGO_URL en el archivo .env');
  process.exit(1);
}

// Eleccion de BD: MongoDB + Mongoose por su flexibilidad con documentos JSON y porque
// este proyecto maneja entidades simples (users/posts) alineadas al modelo de documentos.
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('Conexion a MongoDB establecida');
  })
  .catch((error) => {
    console.error('Error conectando a MongoDB:', error.message);
    process.exit(1);
  });

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Social Media Dashboard API running' });
});

app.use('/auth', authRoutes);
app.use('/', postRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
