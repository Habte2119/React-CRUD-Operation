import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function HomePage() {
  const [stats, setStats] = useState({ users: 0, posts: 0, comments: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, postsRes, commentsRes] = await Promise.all([
        axios.get('http://localhost:8000/users'),
        axios.get('http://localhost:8000/posts'),
        axios.get('http://localhost:8000/comments')
      ]);
      setStats({
        users: usersRes.data.length,
        posts: postsRes.data.length,
        comments: commentsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '50px 0' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#2c3e50', fontWeight: '600' }}>
          Content Management System
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#7f8c8d', marginBottom: '40px' }}>
          Manage your blog content, users, and community engagement
        </p>
        
        {/* Statistics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginBottom: '50px' }}>
          <div style={{ padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
            <h2 style={{ margin: '0', color: '#1976d2' }}>{stats.users}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>Total Users</p>
          </div>
          <div style={{ padding: '20px', backgroundColor: '#f3e5f5', borderRadius: '8px' }}>
            <h2 style={{ margin: '0', color: '#7b1fa2' }}>{stats.posts}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>Published Posts</p>
          </div>
          <div style={{ padding: '20px', backgroundColor: '#e8f5e8', borderRadius: '8px' }}>
            <h2 style={{ margin: '0', color: '#388e3c' }}>{stats.comments}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>User Comments</p>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '50px' }}>
          
          <div className="card" style={{ padding: '25px', borderLeft: '4px solid #3498db' }}>
            <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.3rem' }}>User Management</h3>
            <p style={{ marginBottom: '20px', color: '#7f8c8d', lineHeight: '1.5' }}>
              Manage user accounts and permissions. Create, update, and maintain user profiles.
            </p>
            <Link to="/users" className="btn btn-primary">
              Access Users
            </Link>
          </div>

          <div className="card" style={{ padding: '25px', borderLeft: '4px solid #9b59b6' }}>
            <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.3rem' }}>Content Management</h3>
            <p style={{ marginBottom: '20px', color: '#7f8c8d', lineHeight: '1.5' }}>
              Create and publish blog posts. Full editorial control over your content library.
            </p>
            <Link to="/posts" className="btn btn-primary">
              Access Posts
            </Link>
          </div>

          <div className="card" style={{ padding: '25px', borderLeft: '4px solid #27ae60' }}>
            <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.3rem' }}>Comment Moderation</h3>
            <p style={{ marginBottom: '20px', color: '#7f8c8d', lineHeight: '1.5' }}>
              Monitor and moderate user comments. Maintain quality community discussions.
            </p>
            <Link to="/comments" className="btn btn-primary">
              Access Comments
            </Link>
          </div>

        </div>

        <div style={{ marginTop: '50px', padding: '25px', backgroundColor: '#ecf0f1', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '20px', color: '#2c3e50', fontSize: '1.2rem' }}>System Capabilities</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
            <div>
              <strong style={{ color: '#2c3e50' }}>Create</strong>
              <p style={{ margin: '5px 0 0 0', color: '#7f8c8d', fontSize: '0.9rem' }}>Add new records</p>
            </div>
            <div>
              <strong style={{ color: '#2c3e50' }}>Read</strong>
              <p style={{ margin: '5px 0 0 0', color: '#7f8c8d', fontSize: '0.9rem' }}>View information</p>
            </div>
            <div>
              <strong style={{ color: '#2c3e50' }}>Update</strong>
              <p style={{ margin: '5px 0 0 0', color: '#7f8c8d', fontSize: '0.9rem' }}>Edit existing data</p>
            </div>
            <div>
              <strong style={{ color: '#2c3e50' }}>Delete</strong>
              <p style={{ margin: '5px 0 0 0', color: '#7f8c8d', fontSize: '0.9rem' }}>Remove records</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '40px', padding: '15px', color: '#95a5a6', fontSize: '0.85rem', borderTop: '1px solid #ecf0f1' }}>
          <p>Enterprise Content Management System | React.js • Express.js • MySQL</p>
          <p style={{ marginTop: '10px', fontSize: '0.8rem' }}>By Habtemariam Hailu 2025</p>
          <p style={{ marginTop: '5px', fontSize: '0.75rem' }}>All rights reserved</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;