const express = require('express');
const router = express.Router();
const { getPosts, getPost } = require('../controllers/publicController');

router.get('/', getPosts);
router.get('/posts/:id', getPost);

module.exports = router;

