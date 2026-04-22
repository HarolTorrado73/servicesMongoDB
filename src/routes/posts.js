const express = require('express');
const Post = require('../models/post');
const authenticateJWT = require('../middleware/authenticateJWT');

const router = express.Router();

router.post('/post', authenticateJWT, async (req, res) => {
  try {
    const content = req.body.content || req.body.text;

    // VALIDACION DE POST VACIO: se rechaza contenido vacio o solo espacios.
    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'El contenido del post no puede estar vacio' });
    }

    const createdPost = await Post.create({
      content: content.trim(),
      author: req.user.userId
    });

    return res.status(201).json({
      message: 'Post creado correctamente',
      post: createdPost
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al crear post' });
  }
});

router.post('/posts', authenticateJWT, async (req, res) => {
  try {
    const content = req.body.content || req.body.text;

    // VALIDACION DE POST VACIO: se rechaza contenido vacio o solo espacios.
    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'El contenido del post no puede estar vacio' });
    }

    const createdPost = await Post.create({
      content: content.trim(),
      author: req.user.userId
    });

    return res.status(201).json({
      message: 'Post creado correctamente',
      post: createdPost
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al crear post' });
  }
});

router.get('/posts', authenticateJWT, async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 5, 1);
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find({ author: req.user.userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Post.countDocuments({ author: req.user.userId })
    ]);

    return res.status(200).json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: posts
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al obtener posts' });
  }
});

router.put('/post/:id', authenticateJWT, async (req, res) => {
  try {
    const content = req.body.content || req.body.text;

    // VALIDACION DE POST VACIO: se rechaza contenido vacio o solo espacios.
    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'El contenido del post no puede estar vacio' });
    }

    const updatedPost = await Post.findOneAndUpdate(
      { _id: req.params.id, author: req.user.userId },
      { content: content.trim() },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post no encontrado o sin permisos' });
    }

    return res.status(200).json({
      message: 'Post actualizado correctamente',
      post: updatedPost
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al actualizar post' });
  }
});

router.put('/posts/:postId', authenticateJWT, async (req, res) => {
  try {
    const content = req.body.content || req.body.text;

    // VALIDACION DE POST VACIO: se rechaza contenido vacio o solo espacios.
    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'El contenido del post no puede estar vacio' });
    }

    const updatedPost = await Post.findOneAndUpdate(
      { _id: req.params.postId, author: req.user.userId },
      { content: content.trim() },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post no encontrado o sin permisos' });
    }

    return res.status(200).json({
      message: 'Post actualizado correctamente',
      post: updatedPost
    });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al actualizar post' });
  }
});

router.delete('/post/:id', authenticateJWT, async (req, res) => {
  try {
    const deletedPost = await Post.findOneAndDelete({
      _id: req.params.id,
      author: req.user.userId
    });

    if (!deletedPost) {
      return res.status(404).json({ error: 'Post no encontrado o sin permisos' });
    }

    return res.status(200).json({ message: 'Post eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al eliminar post' });
  }
});

router.delete('/posts/:postId', authenticateJWT, async (req, res) => {
  try {
    const deletedPost = await Post.findOneAndDelete({
      _id: req.params.postId,
      author: req.user.userId
    });

    if (!deletedPost) {
      return res.status(404).json({ error: 'Post no encontrado o sin permisos' });
    }

    return res.status(200).json({ message: 'Post eliminado correctamente', post: deletedPost });
  } catch (error) {
    return res.status(500).json({ error: 'Error interno al eliminar post' });
  }
});

module.exports = router;
