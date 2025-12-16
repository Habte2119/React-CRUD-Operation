import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [selectId, setSelectId] = useState('');
  const [viewMode, setViewMode] = useState('table');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };



  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`http://localhost:8000/posts/${id}`);
        fetchPosts();
        alert('Post deleted successfully!');
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const handleSelectById = () => {
    if (!selectId) {
      return;
    }
    const post = posts.find(p => p.id == selectId);
    if (post) {
      window.location.href = `/read-post/${selectId}`;
    }
  };

  return (
    <div className="container">
      <h1>Posts Management</h1>
      
      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
        <Link to="/users" className="btn btn-secondary">Users</Link>
        <Link to="/posts" className="btn btn-success">Posts</Link>
        <Link to="/comments" className="btn btn-secondary">Comments</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Link to="/create-post" className="btn btn-primary mb-3">Add New Post</Link>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setViewMode('table')} 
            className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Table View
          </button>
          <button 
            onClick={() => setViewMode('cards')} 
            className={`btn ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Card View
          </button>
        </div>
      </div>

      {/* Select by ID */}
      <div className="delete-section">
        <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>Select Post by ID</h3>
        <div className="delete-form">
          <input
            type="number"
            placeholder="Enter Post ID"
            value={selectId}
            onChange={(e) => setSelectId(e.target.value)}
            className="delete-input"
          />
          <button onClick={handleSelectById} className="btn btn-primary">
            Select Post
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Content</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id} data-post-id={post.id}>
                <td><strong>#{post.id}</strong></td>
                <td>{post.title}</td>
                <td>{post.author_name}</td>
                <td>{post.content.substring(0, 50)}...</td>
                <td>{post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'No date'}</td>
                <td>
                  <Link to={`/read-post/${post.id}`} className="btn btn-info">View</Link>
                  <Link to={`/update-post/${post.id}`} className="btn btn-warning">Edit</Link>
                  <button onClick={() => handleDelete(post.id)} className="btn btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Card View */}
      {viewMode === 'cards' && (
        <div className="user-grid">
          {posts.map(post => (
            <div key={post.id} className="user-card" data-post-id={post.id}>
              <h3 style={{ color: '#667eea', marginBottom: '10px' }}>{post.title}</h3>
              <p><strong>ID:</strong> #{post.id}</p>
              <p><strong>Author:</strong> {post.author_name}</p>
              <p><strong>Content:</strong> {post.content.substring(0, 100)}...</p>
              <p><strong>Created:</strong> {post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'N/A'}</p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                <Link to={`/read-post/${post.id}`} className="btn btn-info">View</Link>
                <Link to={`/update-post/${post.id}`} className="btn btn-warning">Edit</Link>
                <button onClick={() => handleDelete(post.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {posts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
          <h3>No posts found</h3>
          <p>Add some posts to get started!</p>
        </div>
      )}
    </div>
  );
}

export default Posts;