const express = require('express');
const path = require('path');
const session = require('express-session');
require('dotenv').config();

const connectDB = require('./config/db');
const sessionConfig = require('./config/session');
const Admin = require('./models/Admin');

const publicRoutes = require('./routes/public');
const adminRoutes = require('./routes/admin');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session(sessionConfig));

// Ensure UTF-8 encoding for HTML responses
app.use((req, res, next) => {
  if (!res.headersSent && !req.path.startsWith('/api')) {
    res.charset = 'utf-8';
  }
  next();
});

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Make session available to all views
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// Routes
app.use('/', publicRoutes);
app.use('/admin', adminRoutes);
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  if (req.path.startsWith('/api')) {
    return res.status(err.status || 500).json({
      error: err.message || 'Internal server error',
    });
  }
  
  res.status(err.status || 500).render('error', {
    message: err.message || 'Something went wrong',
  });
});

// 404 handler
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(404).render('error', { message: 'Page not found' });
});

// Create default admin if it doesn't exist
const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      await Admin.createAdmin('admin', 'Admin@12345');
      console.log('\n========================================');
      console.log('Admin credentials -> username: admin, password: Admin@12345');
      console.log('========================================\n');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
};

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await createDefaultAdmin();
});

