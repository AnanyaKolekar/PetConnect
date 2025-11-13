import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import apiClient from '../api/axiosInstance.jsx';
import PetCard from '../components/PetCard.jsx';
import BackButton from '../components/BackButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const AdopterDashboard = () => {
  const { user, favorites, addFavoriteId, removeFavoriteId } = useAuth();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favoriteError, setFavoriteError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    size: '',
    minPrice: '',
    maxPrice: '',
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 300);

    return () => clearTimeout(timeout);
  }, [filters]);

  const fetchPets = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (debouncedFilters.size) params.size = debouncedFilters.size;
      if (debouncedFilters.search.trim()) params.search = debouncedFilters.search.trim();
      if (debouncedFilters.minPrice) params.minPrice = debouncedFilters.minPrice;
      if (debouncedFilters.maxPrice) params.maxPrice = debouncedFilters.maxPrice;

      const { data } = await apiClient.get('/pets', { params });
      setPets(data);
    } catch (err) {
      setError('Unable to load pets right now.');
    } finally {
      setLoading(false);
    }
  }, [debouncedFilters]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  const favoriteIdSet = useMemo(() => new Set(favorites), [favorites]);

  const filteredPets = useMemo(() => {
    const searchValue = debouncedFilters.search.trim().toLowerCase();
    const minPrice = debouncedFilters.minPrice ? Number(debouncedFilters.minPrice) : null;
    const maxPrice = debouncedFilters.maxPrice ? Number(debouncedFilters.maxPrice) : null;
    const sizeFilter = debouncedFilters.size;

    return pets.filter((pet) => {
      const matchesSearch =
        !searchValue ||
        pet.name.toLowerCase().includes(searchValue) ||
        pet.type.toLowerCase().includes(searchValue) ||
        (pet.breed && pet.breed.toLowerCase().includes(searchValue));

      const matchesSize = !sizeFilter || (pet.size && pet.size === sizeFilter);
      const matchesMinPrice = minPrice === null || (pet.price ?? 0) >= minPrice;
      const matchesMaxPrice = maxPrice === null || (pet.price ?? 0) <= maxPrice;

      return matchesSearch && matchesSize && matchesMinPrice && matchesMaxPrice;
    });
  }, [pets, debouncedFilters]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      size: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const handleToggleFavorite = async (pet) => {
    setFavoriteError('');
    try {
      if (favoriteIdSet.has(pet._id)) {
        await apiClient.delete(`/favorites/${pet._id}`);
        removeFavoriteId(pet._id);
      } else {
        await apiClient.post(`/favorites/${pet._id}`);
        addFavoriteId(pet._id);
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Unable to update favorites right now. Please try again.';
      setFavoriteError(message);
    }
  };

  return (
    <section className="space-y-8">
      <BackButton className="mb-4" />
      <header className="rounded-3xl bg-gradient-to-r from-sky-100 via-white to-sky-50 p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-sky-700">Find your next companion</h1>
        <p className="mt-2 text-sm text-slate-600">
          Browse through pets looking for a forever home. Click a pet to learn more or start the
          adoption process.
        </p>
        <Link to="/" className="mt-4 inline-flex items-center btn-secondary">
          Explore All Pets
        </Link>
      </header>

      <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-secondary">Search pets</h2>
        <p className="mt-1 text-xs text-slate-500">
          Find companions by name, breed, or type.
        </p>
        <label className="mt-4 flex flex-col text-sm font-medium text-secondary">
          <span className="sr-only">Search pets</span>
          <input
            type="search"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search by name, breed, or type"
            className="rounded-xl border border-skysoft px-3 py-3 shadow-inner transition focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
          />
        </label>
      </div>

      <div className="space-y-4 rounded-3xl border border-white/60 bg-white/90 p-6 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-secondary">Filter listings</h2>
          <button
            type="button"
            onClick={handleResetFilters}
            className="self-start rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-skybright hover:text-skybright"
          >
            Clear filters
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <label className="flex flex-col text-sm font-medium text-secondary">
            Pet Size
            <select
              name="size"
              value={filters.size}
              onChange={handleFilterChange}
              className="mt-1 rounded-xl border border-skysoft px-3 py-2 shadow-inner transition focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
            >
              <option value="">Any</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </label>
          <label className="flex flex-col text-sm font-medium text-secondary">
            Min Price
            <input
              type="number"
              name="minPrice"
              min="0"
              value={filters.minPrice}
              onChange={handleFilterChange}
              placeholder="0"
              className="mt-1 rounded-xl border border-skysoft px-3 py-2 shadow-inner transition focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
            />
          </label>
          <label className="flex flex-col text-sm font-medium text-secondary">
            Max Price
            <input
              type="number"
              name="maxPrice"
              min="0"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              placeholder="500"
              className="mt-1 rounded-xl border border-skysoft px-3 py-2 shadow-inner transition focus:border-skybright focus:outline-none focus:ring-2 focus:ring-skysoft"
            />
          </label>
        </div>
        {favoriteError && <p className="text-sm text-red-500">{favoriteError}</p>}
      </div>

      {loading && <p className="text-sm text-slate-500">Loading available pets...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPets.length > 0 ? (
            filteredPets.map((pet) => (
              <PetCard
                key={pet._id}
                pet={pet}
                showFavorite={user?.role === 'adopter'}
                isFavorite={favoriteIdSet.has(pet._id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))
          ) : (
            <p className="text-sm text-slate-500">No pets available right now. Check back soon!</p>
          )}
        </div>
      )}
    </section>
  );
};

export default AdopterDashboard;

