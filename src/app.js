const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'session_secret_change_me',
    resave: false,
    saveUninitialized: false
  })
);
app.use(express.static(path.join(__dirname, '..', 'public')));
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
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

function requireAuth(req, res, next) {
  if (!req.session || !req.session.token) {
    return res.redirect('/login');
  }
  return next();
}

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'register.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'login.html'));
});

app.get('/post', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'post.html'));
});

app.get('/index', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.use('/auth', authRoutes);
app.use('/', authRoutes);
app.use('/', postRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
