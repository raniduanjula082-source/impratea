import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    if (!user || user.role !== 'ADMIN') return;
    
    axios.get('http://localhost:8080/api/users', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => setUsers(res.data))
    .catch(err => console.error("Error fetching users", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user? Their activity will be removed.")) {
      axios.delete(`http://localhost:8080/api/users/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      .then(() => fetchUsers())
      .catch(err => console.error("Error deleting user", err));
    }
  };

  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/" />;
  }

  return (
    <div className="container" style={{padding: '5rem 5%', minHeight: '80vh'}}>
      <h1 className="title-huge" style={{color: 'var(--brand-blue)', fontSize: '3rem'}}>User Activity & Management</h1>
      
      <div style={{marginTop: '3rem', background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-sm)'}}>
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '2px solid #eee', textAlign: 'left'}}>
                <th style={{padding: '1rem'}}>ID</th>
                <th style={{padding: '1rem'}}>Name</th>
                <th style={{padding: '1rem'}}>Email</th>
                <th style={{padding: '1rem'}}>Role</th>
                <th style={{padding: '1rem'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '1rem', color: '#666', fontSize: '0.9rem'}}>{u.id}</td>
                  <td style={{padding: '1rem', fontWeight: 'bold'}}>{u.name == 'Admin' && u.role == 'ADMIN' ? '⭐ ' + u.name : u.name}</td>
                  <td style={{padding: '1rem'}}>{u.email}</td>
                  <td style={{padding: '1rem'}}>{u.role}</td>
                  <td style={{padding: '1rem'}}>
                    {u.role !== 'ADMIN' && (
                      <button 
                        onClick={() => handleDelete(u.id)}
                        className="btn btn-secondary" 
                        style={{padding: '0.5rem 1rem', background: '#ffebee', color: '#c62828', border: 'none'}}>
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p style={{padding: '2rem', textAlign: 'center'}}>No users found.</p>}
        </div>
      </div>
    </div>
  );
}
