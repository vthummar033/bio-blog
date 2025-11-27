const Admin = require('../models/Admin');
const Post = require('../models/Post');
const bcrypt = require('bcrypt');

const showLogin = (req, res) => {
  if (req.session && req.session.adminId) {
    return res.redirect('/admin/posts');
  }
  res.render('admin/login', { error: null });
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.render('admin/login', { 
        error: 'Username and password are required' 
      });
    }
    
    const admin = await Admin.findOne({ username });
    
    if (!admin) {
      return res.render('admin/login', { 
        error: 'Invalid credentials' 
      });
    }
    
    const isValid = await admin.verifyPassword(password);
    
    if (!isValid) {
      return res.render('admin/login', { 
        error: 'Invalid credentials' 
      });
    }
    
    req.session.adminId = admin._id.toString();
    req.session.username = admin.username;
    res.redirect('/admin/posts');
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/admin/login');
  });
};

const listPosts = async (req, res, next) => {
  try {
    const contentType = req.query.contentType || '';
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    
    const query = contentType ? { contentType } : {};
    
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
    
    const total = await Post.countDocuments(query);
    const totalPages = Math.ceil(total / limit);
    
    res.render('admin/posts/index', {
      posts,
      contentType,
      currentPage: page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    });
  } catch (error) {
    next(error);
  }
};

const showCreateForm = (req, res) => {
  res.render('admin/posts/form', { 
    post: null, 
    error: null,
    isEdit: false 
  });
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
    res.redirect('/admin/posts');
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      return res.render('admin/posts/form', {
        post: req.body,
        error: errors.join(', '),
        isEdit: false,
      });
    }
    next(error);
  }
};

const showEditForm = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).lean();
    
    if (!post) {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
    }
    
    res.render('admin/posts/form', { 
      post, 
      error: null,
      isEdit: true 
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
    }
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const { title, contentType, content, images, link, tags } = req.parsedPostData;
    
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
    }
    
    post.title = title;
    post.contentType = contentType;
    post.content = content;
    post.images = images;
    post.link = link;
    post.tags = tags;
    
    await post.save();
    res.redirect('/admin/posts');
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      return res.render('admin/posts/form', {
        post: { ...req.body, _id: req.params.id },
        error: errors.join(', '),
        isEdit: true,
      });
    }
    if (error.name === 'CastError') {
      return res.status(404).render('error', { 
        message: 'Post not found' 
      });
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
    
    res.redirect('/admin/posts');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  showLogin,
  login,
  logout,
  listPosts,
  showCreateForm,
  createPost,
  showEditForm,
  updatePost,
  deletePost,
};

