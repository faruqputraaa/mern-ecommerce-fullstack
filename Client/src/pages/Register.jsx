import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/api';
import {saveUserSession} from '../utils/session';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (formData.password !== formData.confirmPassword) {
    setError('Passwords do not match.');
    return;
  }

  setLoading(true);

  try {
    const { confirmPassword, ...payload } = formData;

    const response = await API.post(
      '/auth/register',
      {
        ...payload,
        usertype: 'user'
      }
    );

    saveUserSession(response.data);

    navigate('/');
    window.location.reload();

  } catch (err) {
    setError(
      err.response?.data?.message ||
      'Registration failed. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex items-center justify-center py-16">
      <div className="w-full max-w-md bg-white border-4 border-black rounded-2xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-4xl font-black text-center uppercase tracking-tighter mb-8">
          Register
        </h1>

        {error && (
          <div className="bg-red-100 border-2 border-red-500 text-red-700 font-bold rounded-xl p-4 mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Username"
            className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Email"
            className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Password"
            className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            placeholder="Confirm Password"
            className="w-full px-4 py-3 border-3 border-black rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 border-4 border-black rounded-xl text-sm font-black uppercase tracking-widest transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm font-medium text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-black hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
