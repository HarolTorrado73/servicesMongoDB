const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email y password son obligatorios' });
    }

    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(409).json({ error: 'El username o email ya existe' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    // EXPIRACION DEL JWT (1h): el token generado vence en 1 hora.
    const token = jwt.sign(
      { userId: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    req.session.token = token;
    req.session.username = user.username;

    if ((req.headers.accept || '').includes('text/html')) {
      return res.redirect(`/index?username=${encodeURIComponent(user.username)}`);
    }

    return res.status(201).json({
      message: 'Usuario registrado correctamente',
      token
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al registrar usuario' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'username y password son obligatorios' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    // EXPIRACION DEL JWT (1h): el token generado vence en 1 hora.
    const token = jwt.sign(
      { userId: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    req.session.token = token;
    req.session.username = user.username;

    if ((req.headers.accept || '').includes('text/html')) {
      return res.redirect(`/index?username=${encodeURIComponent(user.username)}`);
    }

    return res.status(200).json({
      message: 'Login exitoso',
      token
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al iniciar sesion' });
  }
});

router.post('/login-redirect', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'username y password son obligatorios' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    // EXPIRACION DEL JWT (1h): el token generado vence en 1 hora.
    const token = jwt.sign(
      { userId: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    req.session.token = token;
    req.session.username = user.username;

    return res.redirect(302, `/index?username=${encodeURIComponent(user.username)}`);
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al iniciar sesion' });
  }
});

router.get('/login-success', (req, res) => {
  return res.status(200).json({
    message: 'Login por redirect exitoso',
    token: req.query.token || null
  });
});

router.post('/logout', (req, res) => {
  // LOGOUT: en JWT stateless no se destruye el token en backend, solo se elimina en cliente.
  return res.status(200).json({
    message: 'Logout simulado. El cliente debe eliminar su token localmente.'
  });
});

router.get('/logout', (req, res) => {
  // LOGOUT: en JWT stateless no se destruye el token en backend, pero aqui tambien limpiamos sesion para el flujo del lab.
  req.session.destroy(() => {
    return res.redirect('/login');
  });
});

module.exports = router;
