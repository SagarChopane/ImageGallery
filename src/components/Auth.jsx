import  { useState } from 'react';

const USERS = [
  { username: 'user1', password: 'pass123' },
  { username: 'user2', password: 'pass456' },
];

export default function Auth({ onAuth }) {
  const [fields, setFields] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    setFields({ ...fields, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    const valid = USERS.find(
      u => u.username === fields.username && u.password === fields.password
    );
    if (valid) onAuth(fields.username);
    else setError('Invalid credentials');
  }
  return (
    <form onSubmit={handleSubmit} className='auth-form'>
      <input name="username" value={fields.username} onChange={handleChange} placeholder="Username" />
      <input name="password" type="password" value={fields.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Sign In</button>
      {error && <div style={{color:'red'}}>{error}</div>}
    </form>
  );
}
