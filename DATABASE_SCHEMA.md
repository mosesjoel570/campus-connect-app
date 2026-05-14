// Database Schema and Setup Guide
// This file documents the database structure for Campus Connect

/*
===========================================
FIREBASE REALTIME DATABASE STRUCTURE
===========================================

Root: campus-connect-app

posts/
  [postId]:
    id: number (timestamp)
    title: string
    description: string
    category: string (classes|events|study|general)
    createdAt: string (ISO timestamp)
    editedAt: string (ISO timestamp or null)
    userId: string (anonymous uid)
    likes: number
    views: number

users/
  [userId]:
    uid: string (firebase uid)
    joinedAt: string (ISO timestamp)
    postsCount: number
    lastActive: string (ISO timestamp)

categories/
  classes:
    icon: string
    label: string
    description: string
  events:
    icon: string
    label: string
    description: string
  study:
    icon: string
    label: string
    description: string
  general:
    icon: string
    label: string
    description: string

===========================================
MONGODB DOCUMENT STRUCTURE (Node.js)
===========================================

Collections: posts

posts {
  _id: ObjectId
  title: string
  description: string
  category: string
  createdAt: Date
  editedAt: Date (optional)
  userId: string
  likes: number
  views: number
  tags: [string]
  status: string (active|archived|deleted)
}

===========================================
PostgreSQL SCHEMA (Supabase)
===========================================

CREATE TABLE posts (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description VARCHAR(500) NOT NULL,
  category VARCHAR(20) NOT NULL,
  user_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  edited_at TIMESTAMPTZ,
  likes INT DEFAULT 0,
  views INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  posts_count INT DEFAULT 0,
  last_active TIMESTAMPTZ DEFAULT NOW()
);

===========================================
SETUP STEPS
===========================================

1. FIREBASE SETUP (RECOMMENDED - EASIEST)
   a. Go to firebase.google.com
   b. Create new project
   c. Enable Realtime Database (Test mode)
   d. Copy config to firebase-config.js
   e. Enable anonymous authentication
   f. Add database rules (see FIREBASE_RULES.json)

2. MONGODB SETUP (WITH NODE.js)
   a. Create MongoDB Atlas cluster
   b. Get connection string
   c. Store in .env file
   d. Initialize collections

3. SUPABASE SETUP (PostgreSQL Alternative)
   a. Go to supabase.com
   b. Create project
   c. Copy connection strings
   d. Run SQL schema above
   e. Enable RLS policies

4. NODE.js + EXPRESS SETUP
   a. npm init
   b. npm install express dotenv cors mongodb
   c. Create server.js
   d. Setup routes in api/
   e. Connect database

===========================================
INDEXES TO CREATE
===========================================

MongoDB:
- db.posts.createIndex({ createdAt: -1 })
- db.posts.createIndex({ category: 1 })
- db.posts.createIndex({ userId: 1 })

PostgreSQL:
- CREATE INDEX idx_posts_created ON posts(created_at DESC);
- CREATE INDEX idx_posts_category ON posts(category);
- CREATE INDEX idx_posts_user ON posts(user_id);

===========================================
QUERY EXAMPLES
===========================================

GET all posts:
  /api/posts

GET posts by category:
  /api/posts?category=events

GET posts with search:
  /api/posts?search=career

CREATE post:
  POST /api/posts
  {
    "title": "...",
    "description": "...",
    "category": "..."
  }

UPDATE post:
  PUT /api/posts/[id]
  {
    "title": "...",
    "description": "..."
  }

DELETE post:
  DELETE /api/posts/[id]

===========================================
RATE LIMITING
===========================================

Recommended:
- 100 requests per minute per user
- 1000 requests per hour per IP
- Use redis-rate-limiter for Node.js

===========================================
SECURITY RULES
===========================================

Firebase:
{
  "rules": {
    "posts": {
      ".read": true,
      ".write": "auth != null",
      "$postId": {
        ".validate": "newData.hasChildren(['title', 'description', 'category'])"
      }
    }
  }
}

===========================================
BACKUP & RECOVERY
===========================================

Firebase: Automatic daily backups
MongoDB: Configure backup snapshots
PostgreSQL: Use pg_dump for backups
Recommend: Weekly exports to cloud storage

*/

console.log("Database schema loaded");
