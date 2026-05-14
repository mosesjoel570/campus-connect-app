// Application State
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let editingPostId = null;
let currentFilter = 'all';
let currentSearch = '';

// Categories
const CATEGORIES = {
  classes: { icon: '📚', label: 'Classes' },
  events: { icon: '🎉', label: 'Events' },
  study: { icon: '👥', label: 'Study Groups' },
  general: { icon: '💬', label: 'General' }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  displayPosts();
  setupEventListeners();
  requestNotificationPermission();
});

// Setup event listeners
function setupEventListeners() {
  const titleInput = document.getElementById("title");
  const descInput = document.getElementById("description");
  const searchBox = document.getElementById("searchBox");
  
  titleInput.addEventListener('input', (e) => {
    document.getElementById('titleCount').textContent = e.target.value.length;
  });
  
  descInput.addEventListener('input', (e) => {
    document.getElementById('descCount').textContent = e.target.value.length;
  });

  // Search functionality
  searchBox.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    document.getElementById('clearBtn').style.display = currentSearch ? 'block' : 'none';
    displayPosts();
  });
}

// Clear search
function clearSearch() {
  document.getElementById('searchBox').value = '';
  currentSearch = '';
  document.getElementById('clearBtn').style.display = 'none';
  displayPosts();
}

// Filter by category
function filterByCategory(category) {
  currentFilter = category;
  currentSearch = '';
  document.getElementById('searchBox').value = '';
  document.getElementById('clearBtn').style.display = 'none';
  
  // Update button states
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  displayPosts();
}

// Navigation
function showPage(page) {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("add").classList.add("hidden");

  document.getElementById(page).classList.remove("hidden");
  
  if (page === 'add') {
    editingPostId = null;
    document.getElementById("postForm").reset();
    document.getElementById('titleCount').textContent = '0';
    document.getElementById('descCount').textContent = '0';
    document.querySelector('.form-container h2').textContent = 'Create a New Post';
    document.querySelector('.btn-primary').textContent = '📤 Post';
    document.getElementById('category').value = '';
    setTimeout(() => document.getElementById("title").focus(), 100);
  } else if (page === 'home') {
    currentSearch = '';
    document.getElementById('searchBox').value = '';
  }
}

// Add or Update Post
function addPost(event) {
  event.preventDefault();
  
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const category = document.getElementById("category").value;

  if (!title || !description || !category) {
    showNotification("Please fill all fields", "error");
    return;
  }

  if (editingPostId) {
    // Update existing post
    const postIndex = posts.findIndex(p => p.id === editingPostId);
    if (postIndex !== -1) {
      posts[postIndex].title = title;
      posts[postIndex].description = description;
      posts[postIndex].category = category;
      posts[postIndex].editedAt = new Date().toISOString();
      showNotification("Post updated successfully", "success");
    }
  } else {
    // Add new post
    const newPost = {
      id: Date.now(),
      title,
      description,
      category,
      createdAt: new Date().toISOString(),
      editedAt: null
    };
    posts.unshift(newPost);
    
    // Send notification for important categories
    if (category === 'events' || category === 'study') {
      sendNotification(`New ${CATEGORIES[category].label}!`, `${title}`);
    }
    
    showNotification("Post created successfully", "success");
  }

  localStorage.setItem("posts", JSON.stringify(posts));
  
  document.getElementById("postForm").reset();
  document.getElementById('titleCount').textContent = '0';
  document.getElementById('descCount').textContent = '0';
  
  showPage("home");
  currentFilter = 'all';
  displayPosts();
}

// Delete Post
function deletePost(id) {
  if (confirm("Are you sure you want to delete this post?")) {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
    showNotification("Post deleted", "success");
  }
}

// Edit Post
function editPost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  
  editingPostId = id;
  document.getElementById("title").value = post.title;
  document.getElementById("description").value = post.description;
  document.getElementById("category").value = post.category;
  document.getElementById('titleCount').textContent = post.title.length;
  document.getElementById('descCount').textContent = post.description.length;
  
  document.querySelector('.form-container h2').textContent = 'Edit Post';
  document.querySelector('.btn-primary').textContent = '✏️ Update';
  
  showPage("add");
}

// Format timestamp
function formatTime(isoString) {
  if (!isoString) return "Just now";
  
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  
  return date.toLocaleDateString();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Filter posts based on search and category
function getFilteredPosts() {
  return posts.filter(p => {
    const matchesCategory = currentFilter === 'all' || p.category === currentFilter;
    const matchesSearch = !currentSearch || 
      p.title.toLowerCase().includes(currentSearch) ||
      p.description.toLowerCase().includes(currentSearch);
    return matchesCategory && matchesSearch;
  });
}

// Display Posts
function displayPosts() {
  const container = document.getElementById("posts");
  const filteredPosts = getFilteredPosts();
  
  if (filteredPosts.length === 0) {
    let emptyMessage = 'No posts yet. Be the first to share!';
    if (currentSearch) {
      emptyMessage = 'No posts match your search.';
    } else if (currentFilter !== 'all') {
      emptyMessage = `No ${CATEGORIES[currentFilter].label.toLowerCase()} yet.`;
    }
    
    container.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 32px; margin: 20px 0;">📝</p>
        <p>${emptyMessage}</p>
        <button class="btn-primary" onclick="showPage('add')" style="width: 200px; margin: 20px auto 0;">Create First Post</button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = "";
  
  filteredPosts.forEach(p => {
    const div = document.createElement("div");
    div.className = "post";
    
    const categoryInfo = CATEGORIES[p.category] || { icon: '📌', label: 'Unknown' };
    const editLabel = p.editedAt ? ' <span style="font-size: 11px; color: #999;">(edited)</span>' : '';
    
    div.innerHTML = `
      <div class="post-header">
        <span class="post-category">${categoryInfo.icon} ${categoryInfo.label}</span>
      </div>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.description)}</p>
      <div class="post-meta">
        <span class="post-time">${formatTime(p.createdAt)}${editLabel}</span>
        <div class="post-actions">
          <button class="btn-delete" onclick="editPost(${p.id})" title="Edit post">✏️</button>
          <button class="btn-delete" onclick="deletePost(${p.id})" title="Delete post">🗑️</button>
        </div>
      </div>
    `;
    
    container.appendChild(div);
  });
}

// Show Notification Toast
function showNotification(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007BFF'};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    font-weight: 600;
    z-index: 2000;
    animation: slideInUp 0.3s ease-out;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInDown 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Browser Notifications API
function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

function sendNotification(title, message) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body: message,
      icon: 'favicon.svg',
      tag: 'campus-connect',
      requireInteraction: false
    });
  }
}

// Initial display
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', displayPosts);
} else {
  displayPosts();
}

// Add CSS animation for toasts
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translate(-50%, 20px);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }
  
  @keyframes slideInDown {
    from {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    to {
      opacity: 0;
      transform: translate(-50%, 20px);
    }
  }
`;
document.head.appendChild(style);
