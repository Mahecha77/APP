import React, { useState, useEffect } from 'react';
import Users from './components/Users';
import Form from './components/Form';
function App() {
  const [users, setUsers] = useState([]);
  const API_URL = 'http://localhost:3000/users';

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  const addUserToUI = (newUser) => {
    setUsers(prev => [newUser, ...prev]);
  };
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Perfiles de los usuarios</h1>
      <Form apiUrl={API_URL} onUserCreated={addUserToUI} />
      <Users users={users} />
    </div>
  );
}
export default App;
