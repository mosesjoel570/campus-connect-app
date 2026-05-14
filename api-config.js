// Alternative Backend API Configuration
// Use this if deploying with Node.js backend instead of Firebase

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// API Functions for Posts
export const postsAPI = {
  // Get all posts
  async getAll(category = 'all', search = '') {
    try {
      const params = new URLSearchParams({
        ...(category !== 'all' && { category }),
        ...(search && { search })
      });
      const response = await fetch(`${API_BASE_URL}/posts?${params}`);
      if (!response.ok) throw new Error('Failed to fetch posts');
      return await response.json();
    } catch (error) {
      console.error('Error fetching posts:', error);
      return [];
    }
  },

  // Create post
  async create(title, description, category) {
    try {
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          category,
          createdAt: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed to create post');
      return await response.json();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  // Update post
  async update(id, title, description, category) {
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          category,
          editedAt: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed to update post');
      return await response.json();
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  },

  // Delete post
  async delete(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete post');
      return true;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  }
};

export default postsAPI;
