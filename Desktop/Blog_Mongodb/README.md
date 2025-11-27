# Bio Blog

A full-stack Node.js blog application with MongoDB, featuring public blog posts and an admin CRUD panel.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB running locally on port 27017
- npm or yarn package manager

## Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   Create a `.env` file in the root directory with the following content:
   ```
   MONGODB_URI=mongodb://localhost:27017/blogdb
   SESSION_SECRET=dev_secret_
   ```

3. **Seed the database:**
   ```bash
   npm run seed
   ```
   This will create sample blog posts (8-12 posts) and the default admin user.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:3000`

## Default Admin Credentials

- **Username:** `admin`
- **Password:** `Admin@12345`

**Note:** These credentials are automatically created on first server start if they don't exist.

## MongoDB Connection

- **Connection String:** `mongodb://localhost:27017/blogdb`
- **Database Name:** `blogdb`
- **Collections:**
  - `blog_posts` - Stores blog posts
  - `admins` - Stores admin user accounts

## Routes

### Public Routes
- `GET /` - List all blog posts (paginated)
- `GET /posts/:id` - View a single blog post

### Admin Routes
- `GET /admin/login` - Admin login page
- `POST /admin/login` - Authenticate admin user
- `POST /admin/logout` - Logout admin user
- `GET /admin/posts` - List all posts (with filter by contentType)
- `GET /admin/posts/new` - Create new post form
- `POST /admin/posts` - Create a new post
- `GET /admin/posts/:id/edit` - Edit post form
- `POST /admin/posts/:id` - Update a post
- `POST /admin/posts/:id/delete` - Delete a post

### API Routes (Optional)
- `GET /api/posts` - Get all posts (JSON)
- `GET /api/posts/:id` - Get a single post (JSON)
- `POST /api/posts` - Create a post (JSON)
- `PUT /api/posts/:id` - Update a post (JSON)
- `DELETE /api/posts/:id` - Delete a post (JSON)

## Post Content Types

The blog supports four content types:

1. **text** - Text-only posts (requires `content` field)
2. **image** - Image posts (requires `images` array with at least one image)
3. **image+text** - Combined image and text posts (requires both `content` and `images`)
4. **link** - Link posts (requires `link.url` field)

## Project Structure

```
bio-blog/
├── config/
│   ├── db.js          # MongoDB connection
│   └── session.js     # Session configuration
├── controllers/
│   ├── publicController.js
│   ├── adminController.js
│   └── apiController.js
├── middleware/
│   ├── auth.js        # Authentication middleware
│   └── validate.js    # Post validation middleware
├── models/
│   ├── Post.js        # Blog post model
│   └── Admin.js       # Admin user model
├── routes/
│   ├── public.js      # Public routes
│   ├── admin.js       # Admin routes
│   └── api.js         # API routes
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── admin/
│   │   ├── login.ejs
│   │   └── posts/
│   │       ├── index.ejs
│   │       └── form.ejs
│   ├── layout.ejs
│   ├── index.ejs
│   ├── post.ejs
│   └── error.ejs
├── public/
│   └── css/
│       └── styles.css
├── scripts/
│   └── seed.js        # Database seeding script
├── .env               # Environment variables
├── .gitignore
├── package.json
├── server.js          # Main server file
└── README.md
```

## NPM Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed the database with sample data

## Features

- ✅ Public blog post listing with pagination
- ✅ Detailed post view with conditional rendering based on content type
- ✅ Admin authentication with session management
- ✅ Full CRUD operations for blog posts
- ✅ Content type validation and conditional field requirements
- ✅ Responsive, mobile-friendly design
- ✅ MongoDB indexes for performance
- ✅ Error handling and validation
- ✅ Seed script for sample data

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **EJS** - Template engine
- **express-session** - Session management
- **bcrypt** - Password hashing

## License

ISC

