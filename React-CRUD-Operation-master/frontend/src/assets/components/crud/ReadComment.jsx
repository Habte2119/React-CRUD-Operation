import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ReadComment() {
  const { id } = useParams();
  const [comment, setComment] = useState(null);


  useEffect(() => {
    fetchComment();

  }, [id]);

  const fetchComment = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/comments/detailed`);
      const foundComment = response.data.find(c => c.id == id);
      setComment(foundComment);
    } catch (error) {
      console.error('Error fetching comment:', error);
    }
  };

  if (!comment) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Comment Details</h2>
      
      <div className="card">
        <div className="card-body">
          <h3 style={{ marginBottom: '20px' }}>Comment #{comment.id}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <p><strong>ID:</strong> #{comment.id}</p>
            <p><strong>Author:</strong> {comment.author_name || `User #${comment.user_id}`}</p>
            <p><strong>Post:</strong> {comment.post_title || `Post #${comment.post_id}`}</p>
            <p><strong>Created:</strong> {comment.created_at ? new Date(comment.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}</p>
          </div>
          <div>
            <p><strong>Content:</strong></p>
            <p style={{ marginTop: '10px', lineHeight: '1.6' }}>{comment.content}</p>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/comments" className="btn btn-primary">Back to Comments</Link>
        <Link to={`/update-comment/${comment.id}`} className="btn btn-warning">Edit Comment</Link>
      </div>
    </div>
  );
}

export default ReadComment;