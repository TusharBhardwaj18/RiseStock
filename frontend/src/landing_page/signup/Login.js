import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('http://localhost:3002/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        window.location.href = 'http://localhost:3001/';
      } else {
        setError(data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className='container p-4 mt-5 overflow-hidden'>
      <div
        className='border border-3 border-white-50 rounded-5 p-4 mt-0'
        style={{ maxWidth: '500px', margin: '0 auto', minHeight: '400px', backgroundColor: '#02192e' }}
      >
        <div className='text-center fw-bold fs-1' style={{ color: 'blue' }}>
          LOG - <span style={{ color: 'green' }}>IN</span>
        </div>
        <h1 className='text-center text-white-50 fs-5 fw-bold'>Enter Your Credentials</h1>

        {error && (
          <p className='text-center text-danger fw-bold mt-2'>{error}</p>
        )}

        <form onSubmit={handleLogin}>
          <input
            type='email'
            placeholder='Enter your email'
            className='form-control mb-3 rounded-pill p-3'
            style={{ backgroundColor: '#998080', color: 'white', border: 'none' }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Enter your password'
            className='form-control mb-3 rounded-pill p-3'
            style={{ backgroundColor: '#998080', color: 'white', border: 'none' }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type='submit'
            className='btn btn-primary rounded-pill p-2 mt-3 w-100 cursor-pointer'
            style={{ backgroundColor: '#279bfa' }}
          >
            Sign In
          </button>
        </form>

        <a href='/signup' className='text-center fs-6 text-white-50 d-block mt-2'>
          Don't have an account? <span style={{ color: 'green' }}>Sign up here</span>
        </a>
      </div>
    </div>
  );
};

export default Login;