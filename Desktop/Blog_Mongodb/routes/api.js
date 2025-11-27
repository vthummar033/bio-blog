const express = require('express');
const router = express.Router();
const { validatePost } = require('../middleware/validate');
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/apiController');

router.get('/posts', getPosts);
router.get('/posts/:id', getPost);
router.post('/posts', validatePost, createPost);
router.put('/posts/:id', validatePost, updatePost);
router.delete('/posts/:id', deletePost);

module.exports = router;

