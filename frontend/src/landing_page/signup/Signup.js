import React, { useState } from 'react';

const Signup = () => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('http://localhost:3002/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          email,
          password,
          username: email.split('@')[0],
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        window.location.href = 'http://localhost:3001/';
      } else {
        setError(data.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running on port 3002.');
    }
  };

  return (
    <div className='container p-4 mt-5 overflow-hidden'>
      <div
        className='border border-3 border-white-50 rounded-5 p-4 mt-0'
        style={{ maxWidth: '600px', margin: '0 auto', minHeight: '400px', backgroundColor: '#02192e' }}
      >
        <div className='text-center fw-bold fs-1' style={{ color: 'blue' }}>
          SIGN - <span style={{ color: 'green' }}>UP</span>
        </div>
        <h3 className='text-center text-white-50 fs-6 mt-0 mb-3'>
          Join our community of investors today and take the first step towards achieving your financial goals.
        </h3>
        <h1 className='text-center text-white-50 fs-5 fw-bold'>Enter Your Details</h1>

        {error && (
          <p className='text-center text-danger fw-bold mt-2'>{error}</p>
        )}

        <form onSubmit={handleSignup}>
          <input
            type='number'
            placeholder='Enter your phone number'
            className='form-control mb-3 rounded-pill p-3'
            style={{ backgroundColor: '#998080', color: 'white', border: 'none' }}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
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
            placeholder='Create your password'
            className='form-control mb-3 rounded-pill p-3'
            style={{ backgroundColor: '#998080', color: 'white', border: 'none' }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Confirm your password'
            className='form-control mb-3 rounded-pill p-3'
            style={{ backgroundColor: '#998080', color: 'white', border: 'none' }}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button
            type='submit'
            className='btn btn-primary rounded-pill p-2 mt-3 w-100 cursor-pointer'
            style={{ backgroundColor: '#279bfa' }}
          >
            Sign Up
          </button>
        </form>

        <a href='/login' className='text-center fs-6 text-white-50 d-block mt-2'>
          Already have an account? <span style={{ color: 'green' }}>Login here</span>
        </a>
      </div>
    </div>
  );
};

export default Signup;