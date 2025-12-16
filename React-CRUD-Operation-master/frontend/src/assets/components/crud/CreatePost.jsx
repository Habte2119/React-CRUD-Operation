import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    user_id: ''
  });
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8000/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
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
      await axios.post('http://localhost:8000/posts', formData);
      alert('✅ Post created successfully!');
      navigate('/posts');
    } catch (error) {
      console.error('Error creating post:', error);
      alert('❌ Error creating post. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Add New Post</h2>
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter post title"
                required
              />
            </div>
            <div className="form-group">
              <label>Content:</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="form-control"
                rows="6"
                placeholder="Enter post content"
                required
              />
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
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button type="submit" className="btn btn-success">Create Post</button>
              <Link to="/posts" className="btn btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreatePost;