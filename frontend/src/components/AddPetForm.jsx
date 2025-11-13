import { useState } from 'react';

import apiClient from '../api/axiosInstance.jsx';

const initialState = {
  name: '',
  type: '',
  breed: '',
  age: '',
  gender: 'unknown',
  size: 'medium',
  description: '',
  status: 'available',
  price: '',
  location: '',
};

const AddPetForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState(initialState);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (image) {
        data.append('image', image);
      }

      await apiClient.post('/pets', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setFormData(initialState);
      setImage(null);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add pet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-white/60 bg-white/90 p-8 shadow-soft backdrop-blur"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col text-sm font-medium text-secondary">
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Type
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            placeholder="Dog, Cat, etc."
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Breed
          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Age (years)
          <input
            type="number"
            name="age"
            min="0"
            value={formData.age}
            onChange={handleChange}
            required
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Gender
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          >
            <option value="unknown">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Pet Size
          <select
            name="size"
            value={formData.size}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Status
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          >
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="adopted">Adopted</option>
          </select>
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Price (INR)
          <input
            type="number"
            name="price"
            min="0"
            value={formData.price}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-secondary">
          Location
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
      </div>

      <label className="flex flex-col text-sm font-medium text-secondary">
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="mt-1 rounded-xl border border-skysoft px-3 py-2 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-secondary">
        Pet Image
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0])}
          className="mt-1 rounded-xl border border-dashed border-skybright px-3 py-2 text-slate-500 focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
        />
      </label>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary flex w-full justify-center disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Submitting...' : 'Add Pet'}
      </button>
    </form>
  );
};

export default AddPetForm;

