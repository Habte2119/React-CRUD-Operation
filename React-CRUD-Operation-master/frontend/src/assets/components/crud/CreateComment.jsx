import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function CreateComment() {
  const [formData, setFormData] = useState({
    content: '',
    user_id: '',
    post_id: ''
  });
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
    fetchPosts();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8000/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/comments', formData);
      alert('✅ Comment created successfully!');
      navigate('/comments');
    } catch (error) {
      console.error('Error creating comment:', error);
      alert('❌ Error creating comment. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Add New Comment</h2>
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Post:</label>
              <select
                name="post_id"
                value={formData.post_id}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Post</option>
                {posts.map(post => (
                  <option key={post.id} value={post.id}>#{post.id} - {post.title}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Author:</label>
              <select
                name="user_id"
                value={formData.user_id}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Author</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>#{user.id} - {user.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Comment:</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="form-control"
                rows="4"
                placeholder="Enter your comment"
                required
              />
            </div>
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button type="submit" className="btn btn-success">Create Comment</button>
              <Link to="/comments" className="btn btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateComment;