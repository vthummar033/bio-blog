const session = require('express-session');
require('dotenv').config();

const sessionConfig = {
  name: 'bio_blog_sid',
  secret: process.env.SESSION_SECRET || 'dev_secret_change_me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
};

module.exports = sessionConfig;

