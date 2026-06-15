const express = require('express');
const postStore = require('../data/posts');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', {
    posts: postStore.getAllPosts(),
    error: null,
  });
});

router.post('/posts', (req, res) => {
  const { author, title, content } = req.body;

  if (!author?.trim() || !title?.trim() || !content?.trim()) {
    return res.render('index', {
      posts: postStore.getAllPosts(),
      error: 'Please fill in all fields to create a post.',
      formData: { author, title, content },
    });
  }

  postStore.createPost({ author, title, content });
  res.redirect('/');
});

router.get('/posts/:id/edit', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const post = postStore.getPostById(id);

  if (!post) {
    return res.status(404).render('404', { message: 'Post not found.' });
  }

  res.render('edit', { post, error: null });
});

router.post('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { author, title, content } = req.body;
  const post = postStore.getPostById(id);

  if (!post) {
    return res.status(404).render('404', { message: 'Post not found.' });
  }

  if (!author?.trim() || !title?.trim() || !content?.trim()) {
    return res.render('edit', {
      post: { ...post, author, title, content },
      error: 'Please fill in all fields.',
    });
  }

  postStore.updatePost(id, { author, title, content });
  res.redirect('/');
});

router.post('/posts/:id/delete', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const deleted = postStore.deletePost(id);

  if (!deleted) {
    return res.status(404).render('404', { message: 'Post not found.' });
  }

  res.redirect('/');
});

module.exports = router;
