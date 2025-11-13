import { useState } from 'react';

import apiClient from '../api/axiosInstance.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const LoginForm = ({ onSuccess, mode = 'login' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'adopter',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isRegister = mode === 'register';
  const { login } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? '/users/register' : '/users/login';
      const payload = isRegister ? formData : { email: formData.email, password: formData.password };

      const { data } = await apiClient.post(endpoint, payload);
      login(data);
      if (onSuccess) {
        onSuccess(data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-white/70 bg-white/90 p-8 shadow-soft backdrop-blur"
    >
      {isRegister && (
        <label className="flex flex-col text-sm font-medium text-secondary">
          Full Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
      )}

      <label className="flex flex-col text-sm font-medium text-secondary">
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-secondary">
        Password
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength="6"
          className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
        />
      </label>

      {isRegister && (
        <label className="flex flex-col text-sm font-medium text-secondary">
          Role
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          >
            <option value="adopter">Adopter</option>
            <option value="seller">Seller</option>
          </select>
        </label>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary flex w-full justify-center py-3 text-base disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Login'}
      </button>
    </form>
  );
};

export default LoginForm;

