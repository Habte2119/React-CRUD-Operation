import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function UpdateComment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    content: ''
  });

  useEffect(() => {
    fetchComment();
  }, [id]);

  const fetchComment = async () => {
    try {
      const response = await axios.get('http://localhost:8000/comments/detailed');
      const comment = response.data.find(c => c.id == id);
      if (comment) {
        setFormData({
          content: comment.content
        });
      }
    } catch (error) {
      console.error('Error fetching comment:', error);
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
      await axios.put(`http://localhost:8000/comments/${id}`, formData);
      alert('Comment updated successfully!');
      navigate('/comments');
    } catch (error) {
      console.error('Error updating comment:', error);
      alert('Error updating comment. Please try again.');
    }
  };

  return (
    <div className="container">
      <h2>Update Comment #{id}</h2>
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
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
              <button type="submit" className="btn btn-success">Update Comment</button>
              <Link to="/comments" className="btn btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateComment;