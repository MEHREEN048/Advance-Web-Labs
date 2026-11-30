import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [username, setUser] = useState('');
  const [password, setPass] = useState('');
  const [token, setToken] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const register = async () => {
    try {
      const res = await axios.post('http://localhost:5000/register', { username, password });
      alert(res.data);
    } catch (err) {
      alert(err.response?.data || 'Registration failed');
    }
  };

  const login = async () => {
    try {
      const res = await axios.post('http://localhost:5000/login', { username, password });
      setToken(res.data.token);
      alert('Logged in');
    } catch (err) {
      alert(err.response?.data || 'Login failed');
    }
  };

  const getProtected = async () => {
    try {
      const res = await axios.get('http://localhost:5000/protected', {
        headers: { Authorization: token }
      });
      alert(res.data);
    } catch (err) {
      alert(err.response?.data || 'Access denied');
    }
  };

  const updateProfile = async () => {
    try {
      const res = await axios.put(
        'http://localhost:5000/update-profile',
        { name, email },
        { headers: { Authorization: token } }
      );
      alert(res.data);
    } catch (err) {
      alert(err.response?.data || 'Failed to update profile');
    }
  };

  return (
    <div className="auth-container">
      <h2>Account Access</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUser(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPass(e.target.value)}
      />
      <button className="btn-register" onClick={register}>Register</button>
      <button className="btn-login" onClick={login}>Login</button>
      <button className="btn-protected" onClick={getProtected}>Access Protected</button>

      <hr className="divider" />

      <h3>Update Profile</h3>
      <input
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Email Address"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button className="btn-update" onClick={updateProfile}>Update Profile</button>
    </div>
  );
}

export default App;
