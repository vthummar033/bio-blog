const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { validatePost } = require('../middleware/validate');
const {
  showLogin,
  login,
  logout,
  listPosts,
  showCreateForm,
  createPost,
  showEditForm,
  updatePost,
  deletePost,
} = require('../controllers/adminController');

router.get('/login', showLogin);
router.post('/login', login);
router.post('/logout', requireAuth, logout);

router.get('/posts', requireAuth, listPosts);
router.get('/posts/new', requireAuth, showCreateForm);
router.post('/posts', requireAuth, validatePost, createPost);
router.get('/posts/:id/edit', requireAuth, showEditForm);
router.post('/posts/:id', requireAuth, validatePost, updatePost);
router.post('/posts/:id/delete', requireAuth, deletePost);

module.exports = router;

