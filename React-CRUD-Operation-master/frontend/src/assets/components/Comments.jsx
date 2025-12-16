import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Comments() {
  const [comments, setComments] = useState([]);
  const [selectId, setSelectId] = useState('');
  const [viewMode, setViewMode] = useState('table');

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      const response = await axios.get('http://localhost:8000/comments/detailed');
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };



  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await axios.delete(`http://localhost:8000/comments/${id}`);
        fetchComments();
        alert('Comment deleted successfully!');
      } catch (error) {
        console.error('Error deleting comment:', error);
      }
    }
  };

  const handleSelectById = () => {
    if (!selectId) {
      return;
    }
    const comment = comments.find(c => c.id == selectId);
    if (comment) {
      window.location.href = `/read-comment/${selectId}`;
    }
  };

  return (
    <div className="container">
      <h1>Comments Management</h1>
      
      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
        <Link to="/users" className="btn btn-secondary">Users</Link>
        <Link to="/posts" className="btn btn-secondary">Posts</Link>
        <Link to="/comments" className="btn btn-success">Comments</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Link to="/create-comment" className="btn btn-primary mb-3">Add New Comment</Link>
        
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
        <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>Select Comment by ID</h3>
        <div className="delete-form">
          <input
            type="number"
            placeholder="Enter Comment ID"
            value={selectId}
            onChange={(e) => setSelectId(e.target.value)}
            className="delete-input"
          />
          <button onClick={handleSelectById} className="btn btn-primary">
            Select Comment
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Content</th>
              <th>Author</th>
              <th>Post</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {comments.map(comment => (
              <tr key={comment.id} data-comment-id={comment.id}>
                <td><strong>#{comment.id}</strong></td>
                <td>{comment.content}</td>
                <td>{comment.author_name || `User #${comment.user_id}`}</td>
                <td>{comment.post_title || `Post #${comment.post_id}`}</td>
                <td>{comment.created_at ? new Date(comment.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'No date'}</td>
                <td>
                  <Link to={`/read-comment/${comment.id}`} className="btn btn-info">View</Link>
                  <Link to={`/update-comment/${comment.id}`} className="btn btn-warning">Edit</Link>
                  <button onClick={() => handleDelete(comment.id)} className="btn btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Card View */}
      {viewMode === 'cards' && (
        <div className="user-grid">
          {comments.map(comment => (
            <div key={comment.id} className="user-card" data-comment-id={comment.id}>
              <h4 style={{ color: '#667eea', marginBottom: '10px' }}>Comment #{comment.id}</h4>
              <p><strong>Author:</strong> {comment.author_name || `User #${comment.user_id}`}</p>
              <p><strong>Post:</strong> {comment.post_title || `Post #${comment.post_id}`}</p>
              <p><strong>Content:</strong> {comment.content}</p>
              <p><strong>Created:</strong> {comment.created_at ? new Date(comment.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'N/A'}</p>
              <div style={{ marginTop: '15px' }}>
                <Link to={`/read-comment/${comment.id}`} className="btn btn-info">View</Link>
                <Link to={`/update-comment/${comment.id}`} className="btn btn-warning">Edit</Link>
                <button onClick={() => handleDelete(comment.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {comments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
          <h3>No comments found</h3>
          <p>Add some comments to get started!</p>
        </div>
      )}
    </div>
  );
}

export default Comments;