import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function UpdatePost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/posts/${id}`);
      setFormData({
        title: response.data.title,
        content: response.data.content
      });
    } catch (error) {
      console.error('Error fetching post:', error);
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
      await axios.put(`http://localhost:8000/posts/${id}`, formData);
      alert('Post updated successfully!');
      navigate('/posts');
    } catch (error) {
      console.error('Error updating post:', error);
      alert('Error updating post. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Update Post #{id}</h2>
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
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button type="submit" className="btn btn-success">Update Post</button>
              <Link to="/posts" className="btn btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdatePost;