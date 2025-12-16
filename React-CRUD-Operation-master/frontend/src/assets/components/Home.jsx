import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [users, setUsers] = useState([]);
  const [selectId, setSelectId] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'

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

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`http://localhost:8000/users/${id}`);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleSelectById = () => {
    if (!selectId) {
      alert('Please enter a user ID');
      return;
    }
    const user = users.find(u => u.id == selectId);
    if (user) {
      window.location.href = `/read/${selectId}`;
    } else {
      alert('User not found with this ID');
    }
  };

  return (
    <div className="container">
      <h1>Blog Management System</h1>
      
      {/* Navigation Menu */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
        <Link to="/users" className="btn btn-success">Users</Link>
        <Link to="/posts" className="btn btn-secondary">Posts</Link>
        <Link to="/comments" className="btn btn-secondary">Comments</Link>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Link to="/create" className="btn btn-primary mb-3">Add New User</Link>
        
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

      {/* Select by ID Section */}
      <div className="delete-section">
        <h3 style={{ textAlign: 'center', marginBottom: '15px', color: '#333' }}>Select User by ID</h3>
        <div className="delete-form">
          <input
            type="number"
            placeholder="Enter User ID"
            value={selectId}
            onChange={(e) => setSelectId(e.target.value)}
            className="delete-input"
          />
          <button onClick={handleSelectById} className="btn btn-primary">
            Select User
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td><strong>#{user.id}</strong></td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <Link to={`/read/${user.id}`} className="btn btn-info">View</Link>
                  <Link to={`/update/${user.id}`} className="btn btn-warning">Edit</Link>
                  <button onClick={() => handleDelete(user.id)} className="btn btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Card View */}
      {viewMode === 'cards' && (
        <div className="user-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <h3 style={{ color: '#667eea', marginBottom: '10px' }}>{user.name}</h3>
              <p><strong>ID:</strong> #{user.id}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                <Link to={`/read/${user.id}`} className="btn btn-info">View</Link>
                <Link to={`/update/${user.id}`} className="btn btn-warning">Edit</Link>
                <button onClick={() => handleDelete(user.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {users.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
          <h3>No users found</h3>
          <p>Add some users to get started!</p>
        </div>
      )}
    </div>
  );
}

export default Home;