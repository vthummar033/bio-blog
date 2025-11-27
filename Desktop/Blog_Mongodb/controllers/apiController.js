const Post = require('../models/Post');

const getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const contentType = req.query.contentType || '';
    
    const query = contentType ? { contentType } : {};
    
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Post.countDocuments(query);
    
    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Post not found' });
    }
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, contentType, content, images, link, tags } = req.parsedPostData;
    
    const post = new Post({
      title,
      contentType,
      content,
      images,
      link,
      tags,
    });
    
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const { title, contentType, content, images, link, tags } = req.parsedPostData;
    
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    post.title = title;
    post.contentType = contentType;
    post.content = content;
    post.images = images;
    post.link = link;
    post.tags = tags;
    
    await post.save();
    res.json(post);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Post not found' });
    }
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Post not found' });
    }
    next(error);
  }
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
};

