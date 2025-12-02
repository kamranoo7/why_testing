import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {
  const [users, setUsers] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem('token');  // Retrieve token from localStorage
console.log(token);
      if (!token) {
        navigate('/login');  // If no token, redirect to login
        return;
      }

      // Fetch all users from the backend
      const response = await fetch('https://new-assignment-4-bj6j.onrender.com/api/users', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,  // Send token in Authorization header
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUsers(data);  // Store users data
      } else {
        alert('Failed to load users');
      }
    };

    fetchUsers();
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-header">Dashboard</h1>
      <h2 className="users-header">Registered Users:</h2>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user._id} className="user-item">
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
