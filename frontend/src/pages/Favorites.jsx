import { useCallback, useEffect, useMemo, useState } from 'react';

import apiClient from '../api/axiosInstance.jsx';
import BackButton from '../components/BackButton.jsx';
import PetCard from '../components/PetCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Favorites = () => {
  const { user, favorites, refreshFavorites, addFavoriteId, removeFavoriteId } = useAuth();
  const [favoritePets, setFavoritePets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');

  const fetchFavoritePets = useCallback(async () => {
    if (!user || user.role !== 'adopter') {
      setFavoritePets([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const { data } = await apiClient.get('/favorites');
      setFavoritePets(data);
    } catch (err) {
      setError('Unable to load your favorite pets right now.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchFavoritePets();
  }, [fetchFavoritePets]);

  useEffect(() => {
    if (user?.role === 'adopter') {
      refreshFavorites();
    }
  }, [user, refreshFavorites]);

  const favoriteIdSet = useMemo(() => new Set(favorites), [favorites]);

  const handleToggleFavorite = async (pet) => {
    setActionError('');

    try {
      if (favoriteIdSet.has(pet._id)) {
        await apiClient.delete(`/favorites/${pet._id}`);
        removeFavoriteId(pet._id);
        setFavoritePets((prev) => prev.filter((item) => item._id !== pet._id));
      } else {
        await apiClient.post(`/favorites/${pet._id}`);
        addFavoriteId(pet._id);
        await fetchFavoritePets();
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Unable to update favorites. Please try again later.';
      setActionError(message);
    }
  };

  return (
    <section className="space-y-8">
      <BackButton className="mb-4" />
      <header className="rounded-3xl bg-gradient-to-r from-sky-100 via-white to-sky-50 p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-sky-700">My Favorites</h1>
        <p className="mt-2 text-sm text-slate-600">
          Keep track of the pets you love. Remove a pet from this list anytime by tapping the heart.
        </p>
      </header>

      {loading && <p className="text-sm text-slate-500">Loading your favorite pets...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
      {actionError && <p className="text-sm text-red-500">{actionError}</p>}

      {!loading && !error && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoritePets.length > 0 ? (
            favoritePets.map((pet) => (
              <PetCard
                key={pet._id}
                pet={pet}
                showFavorite={user?.role === 'adopter'}
                isFavorite={favoriteIdSet.has(pet._id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))
          ) : (
            <div className="col-span-full rounded-3xl border border-white/60 bg-white/90 p-10 text-center shadow-soft">
              <p className="text-sm text-slate-500">
                You haven&apos;t added any pets to your favorites yet. Tap the heart icon on a pet to
                save it here.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Favorites;


