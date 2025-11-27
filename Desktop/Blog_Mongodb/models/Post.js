const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    default: '',
  },
});

const linkSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  source: {
    type: String,
    default: '',
  },
});

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [5, 'Title must be at least 5 characters'],
    maxlength: [140, 'Title must not exceed 140 characters'],
  },
  contentType: {
    type: String,
    enum: {
      values: ['text', 'image', 'image+text', 'link'],
      message: 'Content type must be one of: text, image, image+text, link',
    },
    required: [true, 'Content type is required'],
  },
  content: {
    type: String,
    default: '',
  },
  images: [imageSchema],
  link: linkSchema,
  tags: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Custom validation based on contentType
postSchema.pre('validate', function(next) {
  const contentType = this.contentType;
  
  if (contentType === 'text') {
    if (!this.content || this.content.trim().length === 0) {
      this.invalidate('content', 'Content is required for text posts');
    }
    if (this.images && this.images.length > 0) {
      this.invalidate('images', 'Images are not allowed for text posts');
    }
    if (this.link) {
      this.invalidate('link', 'Link is not allowed for text posts');
    }
  } else if (contentType === 'image') {
    if (!this.images || this.images.length === 0) {
      this.invalidate('images', 'At least one image is required for image posts');
    }
    if (this.content && this.content.trim().length > 0) {
      this.invalidate('content', 'Content is not allowed for image posts');
    }
    if (this.link) {
      this.invalidate('link', 'Link is not allowed for image posts');
    }
  } else if (contentType === 'image+text') {
    if (!this.content || this.content.trim().length === 0) {
      this.invalidate('content', 'Content is required for image+text posts');
    }
    if (!this.images || this.images.length === 0) {
      this.invalidate('images', 'At least one image is required for image+text posts');
    }
    if (this.link) {
      this.invalidate('link', 'Link is not allowed for image+text posts');
    }
  } else if (contentType === 'link') {
    if (!this.link || !this.link.url) {
      this.invalidate('link', 'Link URL is required for link posts');
    }
    if (this.content && this.content.trim().length > 0) {
      this.invalidate('content', 'Content is not allowed for link posts');
    }
    if (this.images && this.images.length > 0) {
      this.invalidate('images', 'Images are not allowed for link posts');
    }
  }
  
  next();
});

// Create indexes
postSchema.index({ createdAt: -1 });
postSchema.index({ contentType: 1, createdAt: -1 });
postSchema.index({ title: 'text', content: 'text' });

module.exports = mongoose.model('Post', postSchema);

