const Post = require('../models/Post');

const getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
    
    const total = await Post.countDocuments();
    const totalPages = Math.ceil(total / limit);
    
    res.render('index', {
      posts,
      currentPage: page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    });
  } catch (error) {
    next(error);
  }
};

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).lean();
    
    if (!post) {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
    }
    
    res.render('post', { post });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
    }
    next(error);
  }
};

module.exports = {
  getPosts,
  getPost,
};

