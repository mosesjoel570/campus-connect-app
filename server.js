// Campus Connect Backend Server
// Express.js + MongoDB Setup

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// MongoDB Connection
let postsCollection;
let usersCollection;

const mongoUrl = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(mongoUrl);

async function connectDB() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || 'campus-connect');
    postsCollection = db.collection('posts');
    usersCollection = db.collection('users');
    
    // Create indexes
    await postsCollection.createIndex({ createdAt: -1 });
    await postsCollection.createIndex({ category: 1 });
    
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Get all posts
app.get('/api/posts', async (req, res) => {
  try {
    const { category = 'all', search = '', limit = 100, skip = 0 } = req.query;
    
    let filter = {};
    if (category !== 'all') filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const posts = await postsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .toArray();
    
    const total = await postsCollection.countDocuments(filter);
    
    res.json({
      success: true,
      data: posts,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single post
app.get('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const post = await postsCollection.findOne({ id: parseInt(id) });
    
    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }
    
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create post
app.post('/api/posts', async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    // Validation
    if (!title || !description || !category) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields' 
      });
    }
    
    const post = {
      id: Date.now(),
      title,
      description,
      category,
      createdAt: new Date(),
      editedAt: null,
      likes: 0,
      views: 0,
      status: 'active'
    };
    
    const result = await postsCollection.insertOne(post);
    
    res.status(201).json({
      success: true,
      data: { ...post, _id: result.insertedId }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update post
app.put('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category } = req.body;
    
    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (category) updateData.category = category;
    updateData.editedAt = new Date();
    
    const result = await postsCollection.findOneAndUpdate(
      { id: parseInt(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );
    
    if (!result.value) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }
    
    res.json({ success: true, data: result.value });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await postsCollection.deleteOne({ id: parseInt(id) });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }
    
    res.json({ success: true, message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Like post
app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await postsCollection.findOneAndUpdate(
      { id: parseInt(id) },
      { $inc: { likes: 1 } },
      { returnDocument: 'after' }
    );
    
    if (!result.value) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }
    
    res.json({ success: true, data: result.value });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API: http://localhost:${PORT}/api/posts`);
  });
}).catch(error => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await client.close();
  process.exit(0);
});

module.exports = app;
