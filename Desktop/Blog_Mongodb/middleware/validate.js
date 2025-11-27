const Post = require('../models/Post');

const validatePost = async (req, res, next) => {
  try {
    const { title, contentType, content, images, link, tags, linkUrl, linkSource } = req.body;
    
    // Basic validation
    if (!title || title.trim().length < 5 || title.trim().length > 140) {
      const isAPI = req.path.startsWith('/api');
      if (isAPI) {
        return res.status(400).json({ 
          error: 'Title must be between 5 and 140 characters' 
        });
      } else {
        return res.status(400).render('admin/posts/form', {
          post: req.body,
          error: 'Title must be between 5 and 140 characters',
          isEdit: !!req.params.id,
        });
      }
    }
    
    if (!contentType || !['text', 'image', 'image+text', 'link'].includes(contentType)) {
      const isAPI = req.path.startsWith('/api');
      if (isAPI) {
        return res.status(400).json({ 
          error: 'Invalid content type' 
        });
      } else {
        return res.status(400).render('admin/posts/form', {
          post: req.body,
          error: 'Invalid content type',
          isEdit: !!req.params.id,
        });
      }
    }
    
    // Parse images if provided
    let parsedImages = [];
    if (images) {
      try {
        parsedImages = typeof images === 'string' ? JSON.parse(images) : images;
      } catch (e) {
        // Try to parse from form fields (imageUrl_0, imageAlt_0, etc.)
        parsedImages = [];
        let index = 0;
        while (req.body[`imageUrl_${index}`]) {
          const url = req.body[`imageUrl_${index}`].trim();
          const alt = req.body[`imageAlt_${index}`] ? req.body[`imageAlt_${index}`].trim() : '';
          const caption = req.body[`imageCaption_${index}`] ? req.body[`imageCaption_${index}`].trim() : '';
          if (url && alt) {
            parsedImages.push({ url, alt, caption });
          }
          index++;
        }
      }
    } else {
      // Try to parse from form fields even if images is not set
      let index = 0;
      while (req.body[`imageUrl_${index}`]) {
        const url = req.body[`imageUrl_${index}`].trim();
        const alt = req.body[`imageAlt_${index}`] ? req.body[`imageAlt_${index}`].trim() : '';
        const caption = req.body[`imageCaption_${index}`] ? req.body[`imageCaption_${index}`].trim() : '';
        if (url && alt) {
          parsedImages.push({ url, alt, caption });
        }
        index++;
      }
    }
    
    // Parse link if provided
    let parsedLink = null;
    if (link) {
      try {
        parsedLink = typeof link === 'string' ? JSON.parse(link) : link;
      } catch (e) {
        // Try to build from form fields
        if (linkUrl) {
          parsedLink = {
            url: linkUrl.trim(),
            source: linkSource ? linkSource.trim() : '',
          };
        }
      }
    } else if (linkUrl) {
      parsedLink = {
        url: linkUrl.trim(),
        source: linkSource ? linkSource.trim() : '',
      };
    }
    
    // Parse tags if provided
    let parsedTags = [];
    if (tags) {
      try {
        parsedTags = typeof tags === 'string' ? JSON.parse(tags) : tags;
        if (!Array.isArray(parsedTags)) {
          parsedTags = parsedTags.split(',').map(t => t.trim()).filter(t => t);
        }
      } catch (e) {
        // If JSON parse fails, treat as comma-separated string
        parsedTags = tags.split(',').map(t => t.trim()).filter(t => t);
      }
    }
    
    // Create a temporary post to validate
    const tempPost = new Post({
      title: title.trim(),
      contentType,
      content: content ? content.trim() : '',
      images: parsedImages,
      link: parsedLink,
      tags: parsedTags,
    });
    
    await tempPost.validate();
    
    // Attach parsed data to request
    req.parsedPostData = {
      title: title.trim(),
      contentType,
      content: content ? content.trim() : '',
      images: parsedImages,
      link: parsedLink,
      tags: parsedTags,
    };
    
    next();
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      const isAPI = req.path.startsWith('/api');
      if (isAPI) {
        return res.status(400).json({ error: errors.join(', ') });
      } else {
        return res.status(400).render('admin/posts/form', {
          post: req.body,
          error: errors.join(', '),
          isEdit: !!req.params.id,
        });
      }
    }
    next(error);
  }
};

module.exports = { validatePost };

