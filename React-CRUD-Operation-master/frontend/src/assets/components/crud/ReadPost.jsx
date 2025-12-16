import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ReadPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);


  useEffect(() => {
    fetchPost();

  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/posts/${id}`);
      setPost(response.data);
    } catch (error) {
      console.error('Error fetching post:', error);
    }
  };



  if (!post) {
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
      <h2>Post Details</h2>
      
      <div className="card">
        <div className="card-body">
          <h3 style={{ marginBottom: '20px' }}>{post.title}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <p><strong>ID:</strong> #{post.id}</p>
            <p><strong>Author:</strong> {post.author_name}</p>
            <p><strong>Created:</strong> {post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}</p>
          </div>
          <div>
            <p><strong>Content:</strong></p>
            <p style={{ marginTop: '10px', lineHeight: '1.6' }}>{post.content}</p>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/posts" className="btn btn-primary">Back to Posts</Link>
        <Link to={`/update-post/${post.id}`} className="btn btn-warning">Edit Post</Link>
      </div>
    </div>
  );
}

export default ReadPost;